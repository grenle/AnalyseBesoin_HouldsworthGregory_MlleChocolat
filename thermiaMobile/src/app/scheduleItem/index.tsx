import { useLocalSearchParams } from 'expo-router'
import { Button, Text, View } from 'react-native'

import { useSchedule } from '@/schedule/ScheduleContext'
import { ScheduleItem as ScheduleItemT, Status } from '@/schedule/scheduleTypes'

import MeditationScreen from '../meditation'


const noop = () => { }


type NextStepProps = { item: ScheduleItemT }

function ScheduledStep(props: NextStepProps) {
    const { item } = props
    return (
        <View>
            <Text>Phase Diagnostique</Text>
            <Text>Prenez des photos d'état avant intervention.</Text>
            <Button title="Prendre Photos" onPress={() => console.log('taking a picture')} />
        </View>
    )
}

function EnRouteStep(props: NextStepProps) { return <></> }

function DiagnosticStep(props: NextStepProps) { return <></> }

function InspectionStep(props: NextStepProps) { return <></> }

function MissingPartsStep(props: NextStepProps) { return <></> }

function CompletedSummary(props: NextStepProps) { return <></> }


// type Status = "scheduled" | "en-route" | "diagnostic" | "inspection" | "missing-parts" | "sign-off" | "no-show" | "cancelled"

type StatusMatchers<T> = Record<Status, T>


function matchStatus<T>(status: Status, matchers: StatusMatchers<T>) {
    switch (status) {
        case 'scheduled': return matchers['scheduled']
        case 'en-route': return matchers['en-route']
        case 'diagnostic': return matchers['diagnostic']
        case 'inspection': return matchers['inspection']
        case 'missing-parts': return matchers['missing-parts']
        case 'sign-off': return matchers['sign-off']
        case 'no-show': return matchers['no-show']
        case 'cancelled': return matchers['cancelled']
    }
}


export default function ScheduleItem() {
    const { id } = useLocalSearchParams()
    if (!id || typeof id !== 'string') {
        return <MeditationScreen stateKey={'UNKNOWN'} />
    }
    const { items } = useSchedule()
    const item = items[id]
    if (!item) {
        return <MeditationScreen stateKey={'UNKNOWN'} />
    }
    const { status } = item
    const Component = matchStatus(status, {
        'scheduled': ScheduledStep,
        'en-route': ScheduledStep,
        'diagnostic': ScheduledStep,
        'inspection': ScheduledStep,
        'missing-parts': ScheduledStep,
        'sign-off': ScheduledStep,
        'no-show': ScheduledStep,
        'cancelled': ScheduledStep,
    })
    return (
        <View>
            <Text>{item.clientName}</Text>
            <Text>{item.clientPhone}</Text>
            <Component item={item} />
        </View>
    )
}