export interface ContactInfo {
    whatsappNumber: string;
    email: string;
    address: string;
    social: {
        instagram : string;
        linkedin: string;
        tiktok : string;
        facebook: string;
    }
    gymWhatsappMessage: string;
}

export class ContactInfoMock {
    static contactInfo: ContactInfo = {
        whatsappNumber: "593983032800",
        email: "contacto@gmail.com",
        address: "En línea",
        social: {
            instagram : "@falta",
            linkedin: "@falta",
            tiktok : "@falta",
            facebook: "@falta",
        },
        gymWhatsappMessage:
        'Hola RetenFit, tenemos un gimnasio y nos gustaría recibir más información.',
    };
}
