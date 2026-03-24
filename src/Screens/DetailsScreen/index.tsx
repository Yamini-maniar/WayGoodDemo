import React from 'react'
import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'

import {useNavigation, useParams} from '@/Hooks'
import {Colors} from '@/Theme'

export default () => {
  const {university} = useParams<'DetailsScreen'>()
  const navigation = useNavigation()

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <ScrollView>
        <Image source={{uri: university.image}} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.country}>{university.country}</Text>
          <Text style={styles.name}>{university.university}</Text>
          <Text style={styles.description}>{university.description}</Text>
          <Text style={styles.longDesc}>
            The {university.university} offers world-class international programs in{' '}
            {university.country}.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  backButton: {padding: 15},
  backText: {color: Colors.primary, fontSize: 18},
  container: {backgroundColor: Colors.white, flex: 1},
  content: {padding: 20},
  country: {color: Colors.primary, fontSize: 14, fontWeight: 'bold'},
  description: {color: Colors.grey333, fontSize: 16, lineHeight: 22},
  image: {height: 250, width: '100%'},
  longDesc: {color: Colors.grey666, marginTop: 20},
  name: {fontSize: 24, fontWeight: 'bold', marginVertical: 10}
})
