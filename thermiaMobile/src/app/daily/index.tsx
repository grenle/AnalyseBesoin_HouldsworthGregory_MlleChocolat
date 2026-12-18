import { useAuth } from '@/auth/AuthContext'
import { useSchedule } from '@/schedule/ScheduleContext'
import { ScheduleItem } from '@/schedule/scheduleTypes'
import { Redirect, useRouter } from 'expo-router'
import { useMemo } from 'react'
import { Button, FlatList, ListRenderItemInfo, Pressable, StyleSheet, Text, View } from 'react-native'


type ELProps = {
  events: Array<ScheduleItem>
}


const dateToNiceTime = (d: Date) => `${d.getHours()}h${d.getMinutes().toString().padStart(2, '0')}`


function ScheduleIt({ se }: { se: ListRenderItemInfo<ScheduleItem> }) {
  const router = useRouter()
  const { item } = se
  const { id } = item
  return (
    <Pressable onPress={() => router.navigate({pathname: '/scheduleItem', params: {id}})}>
      <View style={styles.listItem}>
        <Text style={styles.title}>{item.clientName}</Text>
        <Text style={styles.address}>{item.address}</Text>
        <Text style={styles.time}>{dateToNiceTime(item.start)}</Text>
      </View>
    </Pressable>
  )
}

// renderItem={ScheduleItem}

function EventList({ events }: ELProps) {
  return <FlatList
    data={events}
    renderItem={item => <ScheduleIt se={item} />}
    keyExtractor={item => item.id}
  />
}

export default function Daily() {
  const { token, logout } = useAuth()
  const { items } = useSchedule()

  const sortedItems = useMemo(() => {
    return Object.values(items).sort((a, b) => a.start.getTime() - b.start.getTime())
  }, [items])

  if (!token) {
    return <Redirect href="/" />
  }

  return <>
    <Text>{token}</Text>
    <Text>Your daily chores, peasant</Text>
    <Button title="Logout" onPress={logout} />
    <EventList events={sortedItems} />
  </>
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listItem: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: 'white',
    marginVertical: 6,
  },
  title: {
    fontSize: 24,
  },
  address: {
    fontSize: 20,
  },
  time: {
    textAlign: 'right',
    fontSize: 20,
  },
  text: {
    color: 'black',
  },
})
