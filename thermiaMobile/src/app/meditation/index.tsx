import React from 'react'
import { View, Text } from 'react-native'

import { MEDITATION_STATES, MeditationKey } from '../../constants/meditationStates.ts'


interface Props {
    stateKey: MeditationKey
}

const text = (content: string) => React.createElement(Text, null, content)

export default function MeditationScreen(props: Props): React.JSX.Element {
  const { stateKey } = props
  const details = MEDITATION_STATES[stateKey] || MEDITATION_STATES.UNKNOWN

  const { title, message } = details
  
  return React.createElement(View, null, [title, message].map(text))
}
