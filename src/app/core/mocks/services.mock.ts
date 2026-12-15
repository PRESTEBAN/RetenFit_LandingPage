export interface SmartService {
  id: string;
  titulo: string;
  icono: string;
  resumenCorto: string;
  descripcionDetallada: string;
  beneficioClave: string;
  ejemploUso: string;
}

export class ServicesMock {
  static services: SmartService[] = [
    {
      id: 'predictor-abandono',
      titulo: 'Predictor de Abandono con Machine Learning',
      icono: '🧠',
      resumenCorto: 'Detecta qué socios están por irse antes de que dejen de venir.',
      descripcionDetallada:
        'El algoritmo analiza la frecuencia de asistencia de cada socio, su evolución semana a semana y señales como el tiempo desde su última visita. Con esos datos calcula un puntaje de riesgo de abandono y clasifica a los socios en riesgo bajo, medio o alto. Resuelve el problema de enterarte de una baja cuando ya es tarde: te avisa con semanas de anticipación para que puedas actuar.',
      beneficioClave: 'Actúas antes de perder al socio, no después.',
      ejemploUso:
        'Un socio que iba 4 veces por semana baja a 1 en tres semanas. El sistema lo marca en riesgo alto y tu equipo lo contacta esa misma semana.',
    },
    {
      id: 'alertas-inasistencia',
      titulo: 'Alertas de Inasistencia Automáticas',
      icono: '🔔',
      resumenCorto: 'Avisa cuando un socio deja de asistir a su rutina habitual y activa el primer contacto antes de que pase demasiado tiempo.',
      descripcionDetallada:
        'El sistema registra cada acceso desde el biométrico y compara la asistencia real con el hábito de cada persona. Cuando un socio supera los días sin venir que son normales para él, genera una alerta y puede enviar un mensaje de seguimiento. Resuelve la falta de seguimiento: nadie tiene que revisar listas a mano para notar quién desapareció.',
      beneficioClave: 'Ningún socio se pierde en silencio.',
      ejemploUso:
        'Una socia que entrena lunes, miércoles y viernes no llega en toda la semana. El viernes por la tarde recibe un mensaje amable por WhatsApp invitándola a volver.',
    },
    {
      id: 'gamificacion-rachas',
      titulo: 'Gamificación de Rachas',
      icono: '🔥',
      resumenCorto: 'Premia la constancia con rachas, metas e insignias.',
      descripcionDetallada:
        'Cuenta las semanas consecutivas en que cada socio cumple su meta de asistencia y muestra su racha de forma visible. Al alcanzar hitos, por ejemplo 4, 8 o 12 semanas seguidas, se desbloquean insignias o beneficios que defines tú. Resuelve la falta de motivación: convierte entrenar en un reto que el socio no quiere romper.',
      beneficioClave: 'Más constancia, que se traduce en más permanencia.',
      ejemploUso:
        'Un socio llega a 8 semanas seguidas y recibe una insignia y un descuento en su batido. Para no perder la racha, sigue entrenando.',
    },
    {
      id: 'analisis-horarios-pico',
      titulo: 'Análisis de Horarios Pico',
      icono: '📊',
      resumenCorto: 'Muestra cuándo se llena tu gimnasio y cuándo queda vacío.',
      descripcionDetallada:
        'Procesa los registros de acceso para construir un mapa de afluencia por hora y día de la semana. Identifica los momentos de saturación, que incomodan a los socios, y los horarios con poca ocupación que puedes aprovechar. Resuelve la falta de datos para decidir dónde reforzar personal, cuándo programar clases o qué promociones lanzar.',
      beneficioClave: 'Decisiones de horarios y personal basadas en datos reales.',
      ejemploUso:
        'El análisis muestra mucha gente de 6 a 8 pm y casi nadie de 2 a 4 pm. Mueves una clase grupal a la tarde y descongestionas la noche.',
    },
    {
      id: 'reactivacion-whatsapp',
      titulo: 'Reactivación Automática de Socios Inactivos por WhatsApp',
      icono: '💬',
      resumenCorto: 'Recupera a quienes ya se alejaron con mensajes personalizados.',
      descripcionDetallada:
        'Toma a los socios inactivos y prepara un mensaje según su situación: cuánto tiempo llevan sin venir, su plan y su horario habitual. Tú revisas y apruebas la campaña, y el envío sale por WhatsApp con un enlace para agendar su regreso. Resuelve el problema de las campañas genéricas que nadie responde, porque cada mensaje parte de la historia real del socio.',
      beneficioClave: 'Más respuestas y regresos que con mensajes masivos.',
      ejemploUso:
        'A los socios que llevan un mes sin asistir les llega una invitación con su horario habitual y un pase de cortesía para retomar la rutina.',
    },
    {
      id: 'panel-retencion',
      titulo: 'Panel de Retención para el Dueño',
      icono: '📈',
      resumenCorto: 'Un tablero claro con las métricas de retención que importan.',
      descripcionDetallada:
        'Reúne en un solo panel la retención mensual y trimestral, las bajas, los socios en riesgo y el efecto de cada acción de seguimiento. Los indicadores se actualizan con los datos de acceso, sin planillas manuales. Resuelve el problema de no saber si lo que haces funciona: ves qué acciones recuperan socios y cuáles no.',
      beneficioClave: 'Mides la retención y compruebas qué estrategias funcionan.',
      ejemploUso:
        'Al cierre del mes revisas cuántos socios en riesgo se recuperaron tras el mensaje de seguimiento y ajustas la campaña del mes siguiente.',
    },
  ];
}