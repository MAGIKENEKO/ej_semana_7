import React, { useState } from 'react'
import { Button, Dialog, Portal, Text, TextInput } from 'react-native-paper'

type FormularioNuevaAsignaturaProps = {
  visible: boolean
  onPressAceptar: (nombre: string) => void
  onPressCancelar: () => void
}

export default function FormularioNuevaAsignatura({
  visible,
  onPressAceptar,
  onPressCancelar,
}: FormularioNuevaAsignaturaProps) {
  const [nombreAsignatura, setNombreAsignatura] = useState("")

  function aceptar() {
    onPressAceptar(nombreAsignatura)
    setNombreAsignatura("")
  }

  function cancelar() {
    setNombreAsignatura("")
    onPressCancelar()
  }

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={cancelar}>
        <Dialog.Icon icon="book-open-variant" />
        <Dialog.Title>Nueva asignatura</Dialog.Title>
        <Dialog.Content style={{ gap: 12 }}>
          <Text variant="bodyMedium">Introduce el nombre de la asignatura que quieres añadir:</Text>
          <TextInput
            mode="outlined"
            placeholder="Nombre de la asignatura"
            value={nombreAsignatura}
            onChangeText={setNombreAsignatura}
            left={<TextInput.Icon icon="book-education-outline" />}
          />
        </Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={cancelar}>Cancelar</Button>
          <Button mode="contained" icon="check" onPress={aceptar}>Aceptar</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  )
}
