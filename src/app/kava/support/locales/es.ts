import type { DocumentContent } from "../../document";

export const es: DocumentContent = {
  metaTitle: "Ayuda de Kava",
  description: "Respuestas sobre Kava, el lector de cómics y libros para iPhone, iPad y Mac, y cómo contactar con nosotros.",
  heading: "Ayuda",
  sections: [
    { title: "¿Qué es Kava?", body: ["Un lector de cómics y libros para iPhone, iPad y Mac. Abre los libros que ya tienes, estén en tu dispositivo, en tu propio servidor o en la nube. No necesitas una cuenta de Kava."] },
    { title: "¿Qué archivos puedo leer?", body: ["CBZ, CBR, CB7, ZIP, RAR, 7Z, PDF, EPUB y TXT.", "Es posible que no se abran los archivos dañados o protegidos con contraseña o DRM."] },
    { title: "¿Qué puedo conectar?", body: [
      { "Servidores y carpetas compartidas": ["Kavita", "Komga", "OPDS", "SMB"], "Almacenamiento en la nube": ["Dropbox", "OneDrive, en iPhone y iPad"] },
      "Ve a Ajustes › Conexiones › Añadir conexión. Con Dropbox y OneDrive, inicia sesión y elige la carpeta donde están tus libros. Kava solo la lee y nunca modifica tus archivos.",
      "OneDrive funciona con cuentas personales de Microsoft, no con cuentas de trabajo o de estudios. Los espacios de equipo de Dropbox no son compatibles.",
    ] },
    { title: "¿Y Google Drive?", body: ["Kava ya no se conecta a Google Drive. Si aparece en la app Archivos, puedes seguir importando libros desde ahí."] },
    { title: "¿Por qué no puedo acceder a mi servidor?", body: ["Abre la dirección en un navegador del mismo dispositivo. Si tampoco carga, revisa la dirección y la red. Para un servidor en casa necesitas la misma red wifi o tu VPN.", "Si carga, revisa en Kava tu nombre de usuario, tu contraseña o la clave de API. Con SMB, comprueba el nombre de la carpeta compartida y si tu cuenta tiene permiso para abrirla."] },
    { title: "¿Por qué no puedo iniciar sesión en Dropbox o OneDrive?", body: ["Abre la conexión en Ajustes › Conexiones, toca «Iniciar sesión de nuevo» y usa la misma cuenta que antes.", "Si aparece una advertencia o se bloquea el acceso, escríbenos y dinos qué pone. Las conexiones que ves dependen también de tu dispositivo y de tu versión de Kava."] },
    { title: "¿Puedo leer sin conexión?", body: ["Sí, cuando el libro ya está en tu dispositivo. Los libros de Dropbox, OneDrive y SMB se descargan al abrirlos y se quedan ahí.", "También puedes elegir «Descargar» en el menú de un libro, para lo que necesitas Kava Pro. Deja la conexión activada; si no, sus libros se ocultan."] },
    { title: "¿Por qué falta una portada?", body: ["Cuando Kava no encuentra una imagen para un libro, muestra una portada sencilla. El libro puede estar bien, así que prueba a abrirlo.", "Si el archivo ha cambiado, abre la conexión en Ajustes › Conexiones y toca «Actualizar conexión»."] },
    { title: "¿Puedo desactivar la búsqueda de información de los libros?", body: ["Sí, en Ajustes › Ajustes avanzados › Búsqueda de metadatos externos. Está activada desde el principio y envía los títulos de los libros a MangaUpdates para encontrar géneros, sinopsis y portadas. Los detalles están en la [política de privacidad](privacy)."] },
    { title: "¿Cómo elimino una conexión o un libro?", body: [
      ["*Una conexión:* ábrela en Ajustes › Conexiones y toca «Desconectar».", "*Una descarga:* elige «Eliminar descarga» en el menú del libro.", "*Un libro importado:* elige «Gestionar archivos» en el menú del libro.", "*Las portadas:* toca «Borrar caché de portadas» en Ajustes › Ajustes de caché."],
      "Cada acción va por separado, así que al desconectar conservas tus descargas. Los libros de tu servidor, de Dropbox y de OneDrive se quedan donde están.",
      "Para retirar también el acceso de Kava, elimina la app en tu cuenta de [Dropbox](dropboxAccess) o de [Microsoft](microsoftAccess) y, si conectaste Google Drive en una versión anterior, en la de [Google](googleAccess).",
    ] },
    { title: "¿Cómo restauro o cancelo Kava Pro?", body: ["Para restaurarlo, abre Ajustes, toca Kava Pro arriba del todo y elige «Restaurar compras». La suscripción mensual se cancela en tu cuenta de App Store."] },
    { title: "¿Algo más?", body: ["Escríbenos, también si tienes preguntas sobre tus datos. Ayuda saber qué dispositivo y qué versión de Kava usas y qué ha pasado. No incluyas contraseñas, claves de API ni códigos de inicio de sesión.", "@"] },
  ],
};
