import type {NavigationProp} from '@react-navigation/native'
import {useNavigation as useNativeNavigation} from '@react-navigation/native'

import type {RootStackParamList} from '@/Types/types'

const useNavigation = () => {
  return useNativeNavigation<NavigationProp<RootStackParamList>>()
}

export default useNavigation
