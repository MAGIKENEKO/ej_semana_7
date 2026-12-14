import { StyleSheet } from 'react-native'
import React from 'react'
import { IconButton, Surface, Text } from 'react-native-paper'
import { Calificacion } from '../model/model'

type VisorCalificacionProps = {
  calificacion: Calificacion
  onPressSubirNota: () => void
  onPressBajarNota: () => void
  onPressBorrarAsignatura: () => void
}

export default function VisorCalificacion({
  calificacion,
  onPressSubirNota,
  onPressBajarNota,
  onPressBorrarAsignatura,
}: VisorCalificacionProps) {
  return (
    <Surface style={styles.contenedor}>
      <IconButton icon="delete" size={24} iconColor="gray" onPress={onPressBorrarAsignatura} />
      <Text variant="titleMedium" style={styles.asignatura}>{calificacion.asignatura}</Text>
      <IconButton icon="minus" size={24} iconColor="white" containerColor="#D32F2F" onPress={onPressBajarNota} />
      <Text variant="headlineMedium" style={styles.nota}>{calificacion.nota}</Text>
      <IconButton icon="plus" size={24} iconColor="white" containerColor="#2E7D32" onPress={onPressSubirNota} />
    </Surface>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E9EEF3",
    marginVertical: 6,
    borderRadius: 8,
  },
  asignatura: {
    flex: 1,
  },
  nota: {
    fontSize: 25,
    fontWeight: "bold",
  },
})
