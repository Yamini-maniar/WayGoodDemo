import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'

import {useNavigation} from '@/Hooks'
import {Colors} from '@/Theme'

import {universityData} from '../../Config/UniversityData'
export default () => {
  const navigation = useNavigation()
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Universities</Text>
      <FlatList
        data={universityData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('DetailsScreen', {university: item})}
          >
            <Image source={{uri: item.image}} style={styles.image} />
            <View style={styles.content}>
              <Text style={styles.name}>{item.university}</Text>
              <Text style={styles.country}>{item.country}</Text>
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    elevation: 3,
    margin: 15,
    overflow: 'hidden'
  },
  container: {backgroundColor: Colors.whiteF5, flex: 1},
  content: {padding: 15},
  country: {color: Colors.primary, marginVertical: 4},
  description: {color: Colors.grey666},
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center'
  },
  image: {height: 150, width: '100%'},
  name: {fontSize: 18, fontWeight: 'bold'}
})
