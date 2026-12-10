export const company={brand:'Constructora LD C.A.',legalName:'Constructora L.D 2026, C.A.',rif:'J-50884928-0',city:'Maracaibo',region:'Zulia',country:'Venezuela',phone:'+584246179383',phoneLabel:'+58 424 617 9383',email:'constructorald.mcbo@gmail.com'} as const;
export const contactEmail=process.env.NEXT_PUBLIC_CONTACT_EMAIL||company.email;
export const whatsapp=(process.env.NEXT_PUBLIC_WHATSAPP||'').replace(/\D/g,'');
