export class CitaService {
    getAll() {
        return new Promise((resolve) => {
            const datosFalsos = [
                { id: 1, cliente: 'Javier Guerrero', servicio: 'Corte Mullet', telefono: '3164397612' },
                { id: 2, cliente: 'Cliente SENA', servicio: 'Barba + Facial', telefono: '3001234567' },
                { id: 3, cliente: 'Pedro Perez', servicio: 'Colorimetría', telefono: '3129876543' }
            ];
            resolve(datosFalsos);
        });
    }
}