import * as Calendar from 'expo-calendar'
import Cam, { CameraView, useCameraPermissions } from 'expo-camera'
import { Redirect } from 'expo-router'
import * as SecureStore from 'expo-secure-store'
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native'

import { useAuth } from '../auth/AuthContext'

import { useState } from 'react'
import * as settings from '../constants/settings'

type SaveQrStore = React.Dispatch<React.SetStateAction<string>>

type SetStoreOk = React.Dispatch<React.SetStateAction<boolean>>

type CamPerm = Cam.PermissionResponse | null

type CamPermStateHandlers<T> = {
  loading: () => T,
  granted: () => T,
  denied: () => T,
}


async function initCalendar() {
  const { status } = await Calendar.requestCalendarPermissions()
  if (status != 'granted') {
    return null
  }

  const calendars = await Calendar.getCalendars(Calendar.EntityTypes.EVENT)
  const workCalendar = calendars.find(cal => cal.name === settings.calendar.name)
  if (workCalendar) {
    return workCalendar
  }

  const { title, name, color } = settings.calendar
  const entityType = Calendar.EntityTypes.EVENT
  return await Calendar.createCalendar({
    title,
    name,
    color,
    entityType,
    source: {
      isLocalAccount: true,
      name,
      type: Calendar.SourceType.LOCAL
    },
    ownerAccount: 'personal',
    accessLevel: Calendar.CalendarAccessLevel.OWNER,
  })
}


function AskForCamPerm(setPerm: () => Promise<Cam.PermissionResponse>) {
  return function () {
    return (
      <View style={styles.container}>
        <Button onPress={setPerm} title="Donner les permissions caméra" />
      </View>
    )
  }
}


function qrValueSaver(setQrData: SaveQrStore, setStoreOk: SetStoreOk) {
  return async function (barcodeResult: Cam.BarcodeScanningResult) {
    const { data } = barcodeResult
    try {
      await SecureStore.setItemAsync('qrValue', data)
      setQrData(data)
      setStoreOk(true)
    }
    catch (e) {
      setStoreOk(false)
    }
  }
}


function matchCamPermState<T>(camPerm: CamPerm, handlers: CamPermStateHandlers<T>) {
  const { loading, granted, denied } = handlers
  return camPerm ? (camPerm.granted ? granted() : denied()) : loading()
}


function WaitingForCamPerm() {
  return (
    <View style={styles.container}>
      <ActivityIndicator />
      <Text>Please wait for camera permission.</Text>
    </View>
  )
}


function GotoDaily() {
  return (
    <Redirect href="/daily" />
  )
}


function Scanning() {
  const [
    cameraPermissions,
    setCameraPermissions
  ] = useCameraPermissions()

  const [scanned, setScanned] = useState(false)

  const { login } = useAuth()

  const handleScanResult = async ({ data }) => {
    if (scanned) {
      return
    }
    setScanned(true)
    await login(data)
  }

  if (cameraPermissions) {
    if (cameraPermissions.granted) {
      return (
        <CameraView
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={handleScanResult}
          style={styles.camera}
          facing="back" />
      )
    }
    else {
      return <Button title="Grant" onPress={setCameraPermissions} />
    }
  }
  else {
    return <ActivityIndicator />
  }
}


function DailyTasks() {
  return (
    <Redirect href="/daily" />
  )
}


export default function Index({ timeoutMS = 5000 }) {
  //const router = useRouter()

  const { isLoading, token } = useAuth()

  console.log('isLoading', isLoading, 'token', token)
  
  if (isLoading) {
    return <Text>Loading</Text>
  }
  if (!token) {
    return <Scanning />
  }
  return <DailyTasks />
}


const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  simpleText: {
    fontSize: 30,
  },
});
