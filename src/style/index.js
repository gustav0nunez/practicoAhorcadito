import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
    },
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
    },
    titulo: {
        fontFamily: 'Macondo',
        fontSize: 40,
        color: '#1e293b',
        marginBottom: 10,
    },

    ahorcadoContainer: {
        marginTop: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    ahorcadoImagen: {
        width: 250,
        height: 250,
    },

    palabraContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: 20,
    },
    letraOculta: {
        fontFamily: 'Macondo',
        fontSize: 35,
        marginHorizontal: 5,
        color: '#1e293b',
    },

    tecladoContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: 10,
        marginTop: 20,
    },
    tecladoBoton: {
        width: 40,
        height: 40,
        backgroundColor: '#374151',
        margin: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
    },
    tecladoTexto: {
        fontFamily: 'Macondo',
        color: 'white',
        fontSize: 20,
    },
    contenedorTecla: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
    },
    cruz: {
        position: 'absolute',
        width: 35,
        height: 35,
        opacity: 0.8,
    },
    textoUsado: {
        color: '#9ca3af',
    },

    resultadoContainer: {
        marginTop: 30,
        alignItems: 'center',
    },
    resultadoTexto: {
        fontFamily: 'Macondo',
        fontSize: 28,
        marginBottom: 20,
        textAlign: 'center',
    },
    ganaste: { color: '#16a34a' },
    perdiste: { color: '#dc2626' },
    botonReiniciar: {
        flexDirection: 'row',
        backgroundColor: '#374151',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    iconoReload: {
        width: 25,
        height: 25,
        marginRight: 10,
        tintColor: 'white',
    },
    textoReiniciar: {
        color: 'white',
        fontFamily: 'Macondo',
        fontSize: 18,
    },
});