import { FlatList, StyleSheet } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FAB, PaperProvider, Portal, Text } from 'react-native-paper'
import CuadroTextoRotulado from "./components/CuadroTextoRotulado";
import CursoPicker from './components/CursoPicker';
import VisorCalificacion from './components/VisorCalificacion';
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura';
import { Calificaciones, Curso, CURSOS } from './model/model';
import {
  añadirAsignatura,
  bajarNota,
  borrarAsignatura,
  calcularMedia,
  inicializarCalificaciones,
  subirNota,
} from './utils/CalificacionUtils';

export default function App() {
  const [nombre, setNombre] = useState<string>("");
  const [apellidos, setApellidos] = useState<string>("");
  const [curso, setCurso] = useState<Curso>(CURSOS[0]);
  const [calificaciones, setCalificaciones] = useState<Calificaciones>(inicializarCalificaciones(CURSOS[0]));
  const [fbAbierto, setFbAbierto] = useState(false);
  const [alertaVisible, setAlertaVisible] = useState(false);

  useEffect(() => {
    setCalificaciones(inicializarCalificaciones(curso));
  }, [curso]);

  const notaMedia = useMemo(
    () => calcularMedia(calificaciones),
    [calificaciones]
  );

  function accionNuevaAsignatura() {
    setAlertaVisible(true);
  }

  function accionBorrarNotas() {
    setCalificaciones(calificaciones.map((c) => ({ ...c, nota: 0 })));
  }

  function aceptarNuevaAsignatura(nombreAsignatura: string) {
    if (nombreAsignatura.trim() !== "") {
      setCalificaciones(añadirAsignatura(calificaciones, nombreAsignatura.trim()));
    }
    setAlertaVisible(false);
  }

  return (
    <PaperProvider>
      <SafeAreaView style={styles.contenedor}>
        <Text variant="titleLarge" style={styles.titulo}>
          Mis notas
        </Text>
        <CuadroTextoRotulado
          rotulo="Nombre"
          placeholder="Ejemplo: Juan Diego"
          value={nombre}
          onChangeText={setNombre}
        />
        <CuadroTextoRotulado
          rotulo="Apellidos"
          placeholder="Ejemplo: Bolívar Ramos"
          value={apellidos}
          onChangeText={setApellidos}
        />
        <CursoPicker rotulo="Curso" curso={curso} onChangeCurso={setCurso} />

        <FlatList
          data={calificaciones}
          keyExtractor={(item) => item.asignatura}
          renderItem={({ item }) => (
            <VisorCalificacion
              calificacion={item}
              onPressSubirNota={() => setCalificaciones(subirNota(calificaciones, item.asignatura))}
              onPressBajarNota={() => setCalificaciones(bajarNota(calificaciones, item.asignatura))}
              onPressBorrarAsignatura={() => setCalificaciones(borrarAsignatura(calificaciones, item.asignatura))}
            />
          )}
        />

        <Text variant="titleLarge" style={styles.media}>
          Nota media: {notaMedia}
        </Text>

        <Portal>
          <FAB.Group
            open={fbAbierto}
            visible={true}
            icon={fbAbierto ? "close" : "plus"}
            actions={[
              { icon: "plus", label: "Nueva asignatura", onPress: accionNuevaAsignatura },
              { icon: "delete", label: "Borrar notas", onPress: accionBorrarNotas },
            ]}
            onStateChange={({ open }) => setFbAbierto(open)}
            backdropColor="rgba(0,0,0,0.8)"
          />
        </Portal>

        <FormularioNuevaAsignatura
          visible={alertaVisible}
          onPressAceptar={aceptarNuevaAsignatura}
          onPressCancelar={() => setAlertaVisible(false)}
        />
      </SafeAreaView>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 20,
    gap: 16,
  },
  titulo: {
    textAlign: "center",
    fontWeight: "bold",
  },
  media: {
    textAlign: "center",
  },
})
