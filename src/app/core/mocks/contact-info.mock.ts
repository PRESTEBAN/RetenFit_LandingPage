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
            instagram: "https://www.instagram.com/retenfit/",
            linkedin: "@falta",
            tiktok: "https://www.tiktok.com/@retenfit5?is_from_webapp=1&sender_device=pc",
            facebook: "https://www.facebook.com/profile.php?id=61597730784567",
        },
        gymWhatsappMessage:
        'Hola RetenFit, tenemos un gimnasio y nos gustaría recibir más información.',
    };
}
