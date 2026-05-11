import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend, ReferenceLine } from 'recharts';
import { Globe, ShieldAlert, Target, TrendingDown, Activity, AlertOctagon } from 'lucide-react';
import { CaseStudy } from '../types';

const ebitdaData = [
  { quarter: 'Q1-23', ebitda: 450, costosHundidos: 200, margenOperativo: 42 },
  { quarter: 'Q2-23', ebitda: 310, costosHundidos: 220, margenOperativo: 28 },
  { quarter: 'Q3-23', ebitda: 250, costosHundidos: 230, margenOperativo: 15 },
  { quarter: 'Q4-23', ebitda: 180, costosHundidos: 240, margenOperativo: 5 },
  { quarter: 'Q1-24', ebitda: 90, costosHundidos: 250, margenOperativo: -12 },
  { quarter: 'Q2-24', ebitda: -40, costosHundidos: 260, margenOperativo: -35 },
];

const peyeaData = [
  { axis: 'Fuerza Financiera (Y+)', value: 2, fill: '#D4AF37' },
  { axis: 'Estabilidad Entorno (Y-)', value: -6, fill: '#111827' },
  { axis: 'Atractivo Industria (X+)', value: 3, fill: '#D4AF37' },
  { axis: 'Ventaja Competitiva (X-)', value: -5, fill: '#A51C30' },
];

export const CASE_1: CaseStudy = {
  id: "case-1",
  shortTitle: "Caso 1: AetherPharma",
  title: "Caso 1: El Vórtice de AetherPharma: Colapso del Modelo Abell y Asfixia PEYEA",
  content: (
    <div className="space-y-10 font-serif leading-relaxed text-lg text-gray-800 w-full animate-fade-in">
      <div className="bg-[#111827] text-white p-8 rounded-lg shadow-2xl border-l-[6px] border-[#D4AF37]">
        <h3 className="text-[#D4AF37] font-bold text-xl tracking-wider mb-4 uppercase flex items-center">
          <AlertOctagon className="mr-3 h-6 w-6"/> Abstracto Ejecutivo Extendido
        </h3>
        <p className="text-gray-300 text-justify">
          AetherPharma, otrora el depredador alfa indiscutible de la biotecnología terapéutica con un histórico <strong className="text-white">ROIC del 28%</strong> y una capitalización bursátil masiva, se enfrenta a un infarto estructural sistémico. 
          Afectada por una tormenta perfecta de disrupciones geopolíticas en la cadena de suministro y el embate frontal de biosimilares asiáticos, su apalancamiento operativo —anteriormente su mayor multiplicador de rentabilidad— ha mutado en una trampa de liquidez irreversible por culpa de sus altísimos costos fijos. 
          Las patentes base han expirado, acercándolos a un temido "Patent Cliff". Las coordenadas de la Matriz PEYEA gritan una advertencia apocalíptica de insolvencia inminente. El <i>Burn Rate</i> actual proyecta la quiebra técnica en 14 meses.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="space-y-8 text-justify">
          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <Globe className="mr-3 h-8 w-8"/> El Shock PESTEL y la Asimetría de Porter
            </h4>
            <p className="mb-4">
              El colapso sistémico inició con un detonante <strong>Político y Legal (PESTEL)</strong>: la revocación abrupta de subsidios continentales a medicamentos clasificados como "no esenciales" sumada a nuevos embargos arancelarios sobre ingredientes activos (API) de occidente a oriente.
            </p>
            <p className="mb-4">
              Bajo la óptica de las <strong>5 Fuerzas de Porter</strong>, el Poder de Negociación de los Proveedores (concentrados en un oligopolio) se tornó en una asfixia directa, imponiendo renegociaciones al contado (spot pricing). Simultáneamente, la Amenaza de Nuevos Entrantes (laboratorios estatales foráneos sin necesidad de ganancia a corto plazo) aplanó violentamente la curva de demanda elástica de la firma.
            </p>
          </section>

          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <ShieldAlert className="mr-3 h-8 w-8"/> Desintegración Estratégica: Foso VRIO y Commoditización
            </h4>
            <p>
              La ventaja competitiva de AetherPharma residió en su marco <strong>VRIO</strong> (Valioso, Raro, Inimitable, Organizado). Sus formulaciones eran inimitables por la complejidad de sus laboratorios de cristalización. 
              Hoy, algoritmos de aprendizaje profundo genético simulan estas moléculas en horas. La propiedad intelectual ha perdido la "I" (Inimitabilidad), democratizando el sector. 
              Sin Pricing Power, AetherPharma es ahora un tomador de precios en un mercado mercantilizado. La firma conserva sus silos organizacionales pesados (la "O" del VRIO), generando burocracia sin valor añadido.
            </p>
          </section>

          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <Target className="mr-3 h-8 w-8"/> Reconfiguración Radical: Transición del Modelo Abell
            </h4>
            <p className="mb-4">
              Para sobrevivir, la junta directiva ha propuesto un pivote tridimensional del núcleo corporativo (Modelo de Abell) que implica dolorosas escisiones:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li><strong>Funciones (¿Qué necesidades?):</strong> Abandonar la curación sintomática aguda (océano rojo) para transicionar hacia la profilaxis genómica y la inmunomodulación predictiva.</li>
              <li><strong>Grupos de Clientes (¿A quiénes?):</strong> Renuncia al paciente-consumidor masivo (donde compiten los genéricos), concentrando el go-to-market en Institutos de Investigación Estatales de alta seguridad y clínicas premium de biogerontología.</li>
              <li><strong>Tecnologías (¿Cómo?):</strong> Venta masiva de centros de síntesis química masiva e internalización de plataformas de IA para descubrimiento in-silico y bioimpresión celular descentralizada.</li>
            </ul>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner">
            <h4 className="font-bold text-xl flex items-center text-[#111827] mb-4">
              <TrendingDown className="mr-2 h-6 w-6 text-[#A51C30]"/> Hemorragia Operativa y CAPEX
            </h4>
            <div className="bg-white p-4 rounded shadow-sm">
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={ebitdaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="quarter" />
                  <YAxis />
                  <Tooltip wrapperClassName="font-sans" />
                  <Legend />
                  <Area type="monotone" dataKey="costosHundidos" stroke="#A51C30" fill="#A51C30" fillOpacity={0.3} name="Obligaciones Fijas + Amort." />
                  <Area type="monotone" dataKey="ebitda" stroke="#111827" fill="#111827" fillOpacity={0.3} name="EBITDA Ajustado" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-sm text-gray-600 px-2 text-justify">
              <strong>Nota del analista:</strong> El apalancamiento operativo es destructivo. Las caídas marginales en ingresos (<i>top-line</i>) se traducen en colapsos masivos del resultado operativo debido a la incapacidad de licuar los costos de las macro-plantas inoperantes.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner">
            <h4 className="font-bold text-xl flex items-center text-[#111827] mb-4">
              <Activity className="mr-2 h-6 w-6 text-[#D4AF37]"/> Diagnóstico Táctico: Coordenadas PEYEA
            </h4>
            <div className="bg-white p-4 rounded shadow-sm">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={peyeaData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                  <XAxis type="number" domain={[-7, 7]} />
                  <YAxis dataKey="axis" type="category" width={160} className="font-sans text-xs font-semibold" />
                  <Tooltip wrapperClassName="font-sans" cursor={{fill: 'transparent'}}/>
                  <ReferenceLine x={0} stroke="#000" />
                  <Bar dataKey="value" barSize={20}>
                    {peyeaData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 border-l-4 border-[#A51C30] bg-[#A51C30]/5 text-xl font-semibold italic mt-12 rounded-r-lg text-gray-700 leading-relaxed shadow-sm">
        "Tener un ROIC histórico brillante es irrelevante para los tenedores de bonos de mañana. Si el entorno se vuelve sísmico y tu Matriz PEYEA computa una contracción defensiva terminal, aferrarse a la inercia cognitiva de tu Modelo de Abell fundacional no es miopía; es matemáticamente un suicidio fiduciario."
      </div>
    </div>
  ),
  questions: [
    {
      q: "NIVEL 1: ¿Cuál fue el doble evento PESTEL que provocó la asimetría inicial en AetherPharma?",
      options: [
        "Inversión estatal en infraestructura y reducción impositiva federal.",
        "Revocación de subsidios de medicamentos y embargos arancelarios de API.",
        "Nuevas patentes biométricas y leyes de descarbonización global.",
        "Escándalos éticos en pruebas clínicas y multas regulatorias antimonopolio."
      ],
      a: 1
    },
    {
      q: "NIVEL 1: Según las 5 Fuerzas de Porter descritas en el caso, ¿por qué los proveedores estrangularon a la firma?",
      options: [
        "Falsa escasez creada por maniobras de marketing digital.",
        "Concentración oligopólica global y renegociaciones bajo 'spot pricing'.",
        "Alta fragmentación e intensidad de rivalidad entre ellos.",
        "Integración vertical hacia adelante por parte de cadenas de farmacias."
      ],
      a: 1
    },
    {
      q: "NIVEL 2: En el marco VRIO, ¿cuál fue el componente exacto que fue vulnerado primero por la IA generativa, desencadenando la pérdida de ventaja competitiva?",
      options: [
        "La Organización burocrática.",
        "El Valor intrínseco (ya no servían para curar).",
        "La Inimitabilidad de sus metodologías de cristalización.",
        "La Rareza del talento ejecutivo farmacéutico."
      ],
      a: 2
    },
    {
      q: "NIVEL 2: Analizando las coordenadas provistas para la Matriz PEYEA (F. Financiera +2, Estabilidad Entorno -6, Atractivo Industria +3, Ventaja Competitiva -5). ¿Cuáles son los vectores directrices netos X e Y?",
      options: [
        "Eje X = -2, Eje Y = -4",
        "Eje X = 2, Eje Y = 4",
        "Eje X = -8, Eje Y = 8",
        "Eje X = -3, Eje Y = -1"
      ],
      a: 0
    },
    {
      q: "NIVEL 3: Con la resultante PEYEA (X=-2, Y=-4), la empresa se ubica en el cuadrante Defensivo. Según la teoría corporativa estricta, ¿cuál es el mandato táctico exclusivo aplicable en este cuadrante?",
      options: [
        "Desarrollo acelerado de productos y penetración de nuevos mercados internacionales.",
        "Integración horizontal, adquisición de Startups hostiles y joint ventures de I+D.",
        "Desinversión radical, liquidación de líneas no rentables, atrincheramiento y protección de liquidez.",
        "Diversificación concéntrica y lanzamiento de derivados químicos menores."
      ],
      a: 2
    },
    {
      q: "NIVEL 3: El Modelo de Abell define el dominio del alcance corporativo. Al migrar hacia 'Profilaxis genómica predictiva', ¿qué vértice exacto del triángulo de Abell está siendo alterado estructuralmente?",
      options: [
        "El vector de Funciones/Necesidades de Uso.",
        "El vector de Grupos de Clases de Clientes.",
        "El vector de Tecnologías del núcleo operativo.",
        "El vector de Retorno Marginal Esperado (ROIC)."
      ],
      a: 0
    },
    {
      q: "NIVEL 4: ¿De qué manera exacerba el 'Apalancamiento Operativo' (Operating Leverage) la crisis financiera graficada entre Q4-23 y Q2-24?",
      options: [
        "Multiplica las ganancias al aumentar el volumen de ventas por sobre el punto muerto.",
        "Genera créditos fiscales deducibles debido a los deterioros (impairment).",
        "Acelera agresivamente la pérdida del EBITDA al caer el volumen, debido a una estructura de costos donde los rubros fijos no pueden licuarse ni ajustarse al mismo ritmo.",
        "Permite reestructurar la deuda emitiendo bonos subordinados y warrants exóticos."
      ],
      a: 2
    },
    {
      q: "NIVEL 4: Considerando la mutación en 'Clientes' del Modelo Abell, el cambio de un enfoque B2C de masividad elástica hacia Institutos Estatales B2B inelásticos es una maniobra diseñada primariamente para:",
      options: [
        "Obtener exenciones impositivas y donaciones caritativas.",
        "Desensibilizar los ingresos frente a las guerras de precios en farmacias retail mediante contratos gubernamentales cerrados de largo plazo.",
        "Evadir la supervisión de la FDA americana.",
        "Permitir la obsolescencia técnica deliberada de medicamentos viejos."
      ],
      a: 1
    },
    {
      q: "NIVEL 5 (HBS Framework): El deterioro simultáneo del VRIO y la imposibilidad de mantener Pricing Power nos indica que el producto se ha comoditizado. En un mercado altamente comoditizado, ¿qué barrera debe erigirse para recrear un foso económico válido?",
      options: [
        "Ventaja absoluta en la estructura diferencial de costos (Liderazgo en Costos) o integración de ecosistemas de switching costs (Costos de Cambio).",
        "Aumento exponencial en marketing B2C enfocado en posicionamiento de lujo farmacéutico.",
        "Inversiones masivas a ciegas en laboratorios físicos de investigación exploratoria sin un pipeline claro.",
        "Declararse en Chapter 11 indefinidamente mientras los precios rebotan."
      ],
      a: 0
    },
    {
      q: "NIVEL 5 (MIT Sloan): Si un analista sostiene que el ROIC histórico del 28% garantiza la recuperación sin necesidad de pivotar el Modelo de Abell, incurre en una desviación heurística fundamental que la teoría de finanzas corporativas define como:",
      options: [
        "La Paradoja de la Agencia y el Capital Libre.",
        "Sesgo de Anclaje Retrospectivo combinado con Falacia de Costos Hundidos y miopía hacia trayectorias tecnológicas externas.",
        "El Teorema de Modigliani-Miller sobre irrelevancia de la deuda.",
        "Hipótesis de Mercados Eficientes en su variante fuerte."
      ],
      a: 1
    },
    {
      q: "NIVEL 6 (HBS Strategy Framework): Al reestructurar el modelo Abell, la maniobra principal no fue solo un cambio de productos o clientes, sino una reconversión de su Core Competence. Si la 'I' de Inimitabilidad física se destruyó, ¿Cuál sería el nuevo foso económico (Moat) teórico de AetherPharma en su versión in-silico y bioimpresión?",
      options: [
        "Economías de Escala Físicas Tradicionales insuperables.",
        "Monopolio de distribución con Farmacias minoristas globales.",
        "Efectos de Red de Datos (Data Network Effects) al entrenar algoritmos de IA con perfiles genómicos masivos privativos, haciendo que cada diagnóstico nuevo mejore el modelo exponencialmente creando ventajas de costos de I+D algorítmico inalcanzables.",
        "Guerra de precios bajos para expulsar genéricos."
      ],
      a: 2
    },
    {
      q: "NIVEL 6: Matemáticamente, ¿cómo interactúa dinámicamente un ROIC decrépito con una Tasa Libre de Riesgo macroeconómica en constante ascenso producto de políticas monetarias restrictivas severas?",
      options: [
        "Mejora automáticamente el ROIC por la indexación a la inflación subyacente.",
        "No hay interacción alguna puesto que el ROIC es inelástico.",
        "El apalancamiento financiero corporativo produce dividendos extra mágicamente.",
        "Acelera abrupta y trágicamente el efecto de Destrucción de Valor, ya que incrementa pasivamente el Costo de Capital (WACC base), haciendo que el margen de diferencial negativo (ROIC - WACC) se vuelva aún más asfixiante e insostenible sin requerir fallos operativos adicionales."
      ],
      a: 3
    },
    {
      q: "NIVEL 7 (Adquisiciones en Crisis): Si un Fondo Buitre decide lanzar una OPA hostil por AetherPharma, dado que el ROI ha perforado irreversiblemente al WACC hacia abajo, el múltiplo de valoración teórico sobre el valor en libros (Price-to-Book Ratio) justificado en este momento debería ser:",
      options: [
        "Estrictamente menor de 1.0x (Cotización con descuento destructivo que asimila y descuenta las destrucciones futuras ineludibles del capital inmovilizado).",
        "Exactamente 1.0x ya que los libros nunca fallan el valor patrimonial intrínseco.",
        "Mayor a 3.0x premiando la historia gloriosa rentabilista pasada.",
        "Infinito, ya que el EBITDA se vuelve imaginario."
      ],
      a: 0
    },
    {
      q: "NIVEL 7: El modelo PESTEL asume correlaciones asimétricas. El marco de 'Embargo Arancelario' provocó originariamente un choque de oferta (Restricción productiva operativa). ¿Cuál fue el dramático efecto multiplicativo endógeno derivado que remató evaporando por completo su Pricing Power restante?",
      options: [
        "Que los sindicatos exigieron el pago mediante opciones en vez de salario fijo corporativo.",
        "Que el estado procediera a aumentar los subsidios indirectos encareciendo el servicio web logístico interconectado.",
        "Lanzamientos de campañas ecologistas hostiles desestabilizando a la junta corporativa local de marketing digital.",
        "La aparición oportuna y avasallante del oligopolio estatal extranjero exento de gravamen (Sustitutos e ingentes Nuevos Entrantes financiados extrabursátilmente) quienes no padecieron la disrupción geofísica e impusieron techos de precios agresivos predadores en un bien que perdió su rareza cristalina base."
      ],
      a: 3
    },
    {
      q: "NIVEL EXTREMO (MIT Sloan Director's Cut): En un modelo PEYEA confinado sólidamente bajo Coordenadas (-2, -4) de índole terminal donde el Atrincheramiento, la Desinversión estricta y Liquidación son indudablemente las respuestas corporativas mandatorias, ¿Cuál es la 'Falla de Agencia y Riesgo Moral' más inminente que exhibiría el equipo ejecutivo CEO actual al negarse a ejecutar dicha estrategia de autopsia si y solo si su esquema multimillonario de bonos (Stock Options Vesting) aún está atado irrevocablemente al Crecimiento Bruto (Top-Line Growth)?",
      options: [
        "Renunciarán inmediatamente por su alto código ético filantrópico salvaguardando los activos.",
        "Destruirían sistemáticamente un valor económico mayor ejecutando irreflexivamente adquisiciones inorgánicas hostiles hiper-apalancadas ('Empire Building') para maquillar groseramente e inflar los ingresos brutos, cobrando sus masivos incentivos personales de salida antes que la entidad capitule y colapse por estrés en las deudas no aseguradas.",
        "Iniciarían la quiebra ordenada y estructurada (Chapter 11) devolviendo pacíficamente excedentes al fondo garantizado.",
        "Reducirán drásticamente sus bonificaciones y aplicarán el atrincheramiento en contraposición a sus incentivos contractuales ciegamente e ignorándolos a su pesar inminente voluntario para el bien social humanitario."
      ],
      a: 1
    }
  ]
};
