import type {University} from './University'

export type RootStackParamList = {
  HomeScreen: undefined
  DetailsScreen: {university: University}
}
