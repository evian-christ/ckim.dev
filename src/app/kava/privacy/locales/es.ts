import type { DocumentContent } from "../../document";

export const es: DocumentContent = {
  metaTitle: "Política de privacidad de Kava",
  description: "Qué guarda Kava, qué envía a los servicios que conectas y cómo eliminar tus datos o retirar el acceso.",
  heading: "Política de|privacidad",
  facts: ["Fecha de entrada en vigor: 31 de diciembre de 2026", "App: Kava", "Desarrollador: Chan Kim"],
  short: { title: "En resumen", items: [
    "Sin publicidad ni análisis de uso",
    "Sin cuenta de Kava y sin un servidor de Kava que guarde tus libros o tu historial de lectura",
    "En Dropbox y OneDrive, Kava solo lee y nunca modifica tus archivos",
    "Los títulos se envían a MangaUpdates para buscar información de los libros, y puedes desactivarlo",
  ] },
  sections: [
    { title: "En tu dispositivo", body: [
      "Kava guarda *en tu dispositivo* los datos de conexión, las listas de tus bibliotecas, los ajustes, el historial de lectura, los favoritos, los marcadores, los resaltados, las notas, la información de los libros y las portadas, además de los libros que importas o descargas. Los usa para conectar tus bibliotecas, mostrar tus libros y abrirlos donde los dejaste. Los datos de inicio de sesión se guardan en el llavero del dispositivo.",
      "El desarrollador no tiene ningún servidor que guarde tus libros o tu historial de lectura. Kava no contiene SDK de publicidad ni de análisis, y no usa tus libros ni tu historial con fines publicitarios.",
    ] },
    { title: "Tus servidores y carpetas compartidas", body: ["Cuando conectas Kavita, Komga, OPDS o SMB, Kava envía tus datos de inicio de sesión y sus solicitudes directamente a ese servidor. Si el servidor lo permite, también se envían tu progreso de lectura y tus favoritos. Quien administra el servidor puede ver datos de conexión como tu dirección IP, y a lo que se guarda allí se le aplica su propia política."] },
    { title: "Dropbox", body: [
      "Inicias sesión en la página de Dropbox. Kava pide los permisos account_info.read, files.metadata.read y files.content.read. *Solo permiten leer*, pero pueden abarcar todo tu Dropbox y no solo la carpeta elegida, porque Kava te deja elegir cualquier carpeta. Solo muestra los libros compatibles de esa carpeta.",
      "Kava usa el identificador y el nombre de tu cuenta y el identificador de tu espacio principal para distinguir las conexiones. Usa los nombres, identificadores, ubicaciones, tipos, tamaños, versiones y cambios de archivos y carpetas para crear tu biblioteca. Las portadas y los libros van directamente de Dropbox a tu dispositivo, sin pasar por el desarrollador. Kava no sube, modifica ni elimina nada en tu Dropbox, ni guarda allí tu posición de lectura. Los espacios de equipo de Dropbox Business no están incluidos.",
    ] },
    { title: "OneDrive", body: [
      "En iPhone y iPad puedes conectar una cuenta personal de Microsoft. Las cuentas de trabajo o de estudios y SharePoint no están incluidos. Kava pide el permiso Files.Read, que *solo permite leer*, pero puede abarcar más archivos que la carpeta elegida. Solo muestra los libros compatibles de esa carpeta.",
      "Kava usa el identificador y el nombre de tu cuenta, y los nombres, identificadores, ubicaciones, tipos, tamaños, versiones y cambios de archivos y carpetas, con los mismos fines que en Dropbox. Las portadas y los libros van directamente de Microsoft a tu dispositivo. Kava no sube, modifica ni elimina nada en tu OneDrive, ni guarda allí tu posición de lectura.",
      "Las herramientas de inicio de sesión de Microsoft guardan tu sesión en una parte del llavero reservada para Kava. Microsoft puede tratar datos de cuenta, dispositivo, red y diagnóstico para el inicio de sesión, la seguridad y el funcionamiento de su servicio, como explica su declaración de privacidad. El desarrollador no recibe ni tus tokens de inicio de sesión ni tus libros.",
    ] },
    { title: "Google Drive (ya no es compatible)", body: [
      "Kava ya no se conecta a Google Drive ni pide acceso a una cuenta de Google. Los libros que importas de Google Drive con la app Archivos se tratan como cualquier otro archivo importado.",
      "Las versiones anteriores podían conectarse con el permiso de solo lectura drive.readonly. La información de la biblioteca y las descargas de entonces pueden permanecer en tu dispositivo hasta que las elimines o borres la app. El uso y la transferencia por parte de Kava de la información recibida de las API de Google cumplen la [Política de Datos de Usuario de los Servicios de API de Google](googleUserData), incluidos los requisitos de Uso Limitado (Limited Use). Esa información no se vende, no se usa con fines publicitarios ni se usa para entrenar modelos de IA generalizados.",
    ] },
    { title: "Información de los libros de otros servicios", body: [
      "Para encontrar información y portadas de tus libros, Kava envía a MangaUpdates títulos, términos de búsqueda o identificadores de series de MangaUpdates, incluidos los títulos de las bibliotecas que conectas. Está activado desde el principio. Puedes desactivarlo en cualquier momento, incluso antes de conectar una biblioteca, en Ajustes › Ajustes avanzados › Búsqueda de metadatos externos.",
      "Si vinculas una obra por tu cuenta, Kava envía tu búsqueda al servicio que elijas, MangaUpdates u Open Library, aunque la búsqueda automática esté desactivada. Al actualizar un vínculo con Open Library se envía allí el identificador de la obra. Kava nunca usa Open Library de forma automática.",
      "Si activas «Buscar con títulos alternativos», Kava también envía títulos a Wikipedia para encontrar el título en inglés. Al principio está desactivado.",
      "El contenido de tus libros, tus contraseñas y tus datos de inicio de sesión *no se envían a estos servicios*. Estos y los servidores de las imágenes de portada pueden ver datos de conexión como tu dirección IP. Las versiones anteriores de Kava usan AniList en lugar de MangaUpdates.",
    ] },
    { title: "iCloud y copias de seguridad", body: [
      "Si usas una biblioteca de iCloud o activas la sincronización de biblioteca con iCloud, el servicio iCloud de Apple guarda, según la función, los archivos de esa biblioteca o la información de tu biblioteca y tu estado de lectura, incluidos marcadores, resaltados y notas. Conectar Dropbox u OneDrive no activa esta función, y sus datos de inicio de sesión no se sincronizan. A iCloud se le aplican las políticas de Apple.",
      "Otros datos de la app pueden formar parte de la copia de seguridad de tu dispositivo, según sus ajustes. Los libros descargados para leer no se incluyen.",
    ] },
    { title: "Compras", body: ["Kava Pro se compra y se restaura a través del App Store de Apple. Kava comprueba si lo tienes para desbloquear las funciones Pro. El desarrollador no recibe tus datos de pago."] },
    { title: "Eliminar tus datos", body: [
      ["*Una conexión:* ábrela en Ajustes › Conexiones y toca «Desconectar».", "*Una descarga:* elige «Eliminar descarga» en el menú del libro.", "*Un libro importado:* elige «Gestionar archivos» en el menú del libro.", "*Las portadas:* toca «Borrar caché de portadas» en Ajustes › Ajustes de caché."],
      "La información de tu biblioteca, tu historial y tus descargas permanecen en tu dispositivo mientras la app los necesite o hasta que los elimines. Al desconectar conservas tus descargas. Al quitar la última conexión de una cuenta de Dropbox u OneDrive, también se borra su sesión del dispositivo. Eliminar una descarga no cambia el original en tu servidor, en Dropbox ni en OneDrive.",
      "Al borrar la app se eliminan sus archivos y ajustes del dispositivo. Pueden quedar elementos del llavero, copias de seguridad y datos en iCloud o en los servicios conectados, que gestionas en los ajustes del dispositivo o del servicio. Para los datos de un servidor, contacta con quien lo administra. El desarrollador no puede abrir ni eliminar archivos de tu dispositivo ni de tus cuentas.",
    ] },
    { title: "Retirar el acceso", body: [
      "Desconectar en Kava no retira el permiso que diste en el servicio. Puedes hacerlo en tu cuenta:",
      ["[Apps conectadas de Dropbox](dropboxAccess)", "[Permisos de apps de Microsoft](microsoftAccess)", "[Conexiones de la cuenta de Google](googleAccess), si usaste Google Drive en una versión anterior"],
      "Después, Kava ya no podrá leer tus archivos allí. Los libros ya descargados permanecen en tu dispositivo hasta que los elimines.",
    ] },
    { title: "Contacto", body: [
      "Si tienes preguntas sobre privacidad, o quieres consultar, corregir o eliminar los mensajes que nos has enviado, escribe a:",
      "@",
      "Recibimos tu dirección de correo, tu mensaje y lo que adjuntes, y lo usamos para responderte y resolver el problema. El correo pasa por tu servicio de correo y por nuestra cuenta de Gmail. Lo conservamos el tiempo necesario para ayudarte y lo eliminamos si lo pides, salvo que la ley nos obligue a guardarlo. No envíes contraseñas, códigos de inicio de sesión, claves de API, enlaces de descarga privados ni libros. Escribirnos no nos da acceso a tu biblioteca.",
    ] },
    { title: "Otros servicios y este sitio web", body: [
      "Kava se desarrolla de forma independiente y no está afiliada a Google, Microsoft ni Dropbox. Apple, MangaUpdates, Open Library, AniList, Wikipedia, los servicios de correo y los servicios que conectas tienen su propia política de privacidad, entre ellas:",
      ["[Política de privacidad de Dropbox](dropboxPrivacy)", "[Declaración de privacidad de Microsoft](microsoftPrivacy)", "[Política de Privacidad de Google](googlePrivacy)"],
      "La empresa que aloja este sitio web puede tratar datos habituales de las solicitudes, como tu dirección IP, para mostrar y proteger sus páginas.",
    ] },
    { title: "Cambios en esta política", body: ["Si cambia la forma en que Kava trata los datos, actualizaremos esta página y su fecha de entrada en vigor."] },
  ],
};
