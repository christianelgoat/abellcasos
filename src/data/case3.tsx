import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ReferenceLine } from 'recharts';
import { Target, Activity, TrendingDown, AlignVerticalJustifyStart, Cpu } from 'lucide-react';
import { CaseStudy } from '../types';

const roicData = [
  { year: '2021', roic: 25, wacc: 8, margenNeto: 18 },
  { year: '2022', roic: 28, wacc: 8.5, margenNeto: 22 },
  { year: '2023', roic: 15, wacc: 10.5, margenNeto: 8 },
  { year: '2024', roic: 4, wacc: 12.5, margenNeto: -6 },
];

const capexData = [
  { name: 'Gigafactorías Liquidas Obsoletas', value: 72, fill: '#A51C30' },
  { name: 'I+D (Estado Sólido Innovación)', value: 8, fill: '#D4AF37' },
  { name: 'Red de Extracción Minera Fija', value: 20, fill: '#111827' },
];

export const CASE_3: CaseStudy = {
  id: "case-3",
  shortTitle: "Caso 3: NovaLithium",
  title: "Caso 3: El Vórtice Destructivo de Valor de NovaLithium: Anatomía de la Falacia de Costos Hundidos y la Tragedia del WACC",
  content: (
    <div className="space-y-10 font-serif leading-relaxed text-lg text-gray-800 w-full animate-fade-in">
      <div className="bg-[#111827] text-white p-8 rounded-lg shadow-2xl border-l-[6px] border-[#D4AF37]">
        <h3 className="text-[#D4AF37] font-bold text-xl tracking-wider mb-4 uppercase flex items-center">
          <Cpu className="mr-3 h-6 w-6"/> Abstracto Ejecutivo Analítico
        </h3>
        <p className="text-gray-300 text-justify">
          NovaLithium dominó el ciclo de electrificación global mediante gigantescas inversiones intensivas en capital (15 Billones USD en CAPEX) para Gigafactorías de iones de litio de electrolito líquido. El ROIC proyectado inicialmente, dictaminado bajo supuestos teóricos impecables y apalancamiento subsidiario, era estratosférico e intocable. 
          No obstante, un asalto tecnológico silencioso proveniente de laboratorios ajenos, manifestado en el desarrollo viable de las baterías de estado sólido (La irrupción definitiva en la "Amenaza de Nuevos Sustitutos" de Porter), ha masacrado las proyecciones financieras y desplomado las primas de precio de la tecnología legacy. 
          En lugar de liquidar posiciones o reconvertir líneas temporalmente asumiendo fuertes mermas patrimoniales, la junta de accionistas se atrinchera para proteger sus inversiones fundacionales, cayendo de rodillas ante la profunda disonancia cognitiva de la <strong>Falacia de los Costos Hundidos</strong>.
          La asimetría de información entre ingenieros de I+D y directores financieros agravó la miopía. Hoy, la herida financiera suprema ha madurado: el Coste Promedio Ponderado de Capital (WACC) ha devorado y superado irreversiblemente su Retorno sobre la Inversión (ROIC). Operar y expandir ventas hoy ya no rinde utilidades, cada ciclo y rotación de activos <i>destruye sistemáticamente</i> Valor Económico Agregado (EVA).
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="space-y-8 text-justify">
          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <TrendingDown className="mr-3 h-8 w-8"/> Vector Porter y Barreras Erosionadas
            </h4>
            <p className="mb-4">
              Bajo el rigor de las <strong>5 Fuerzas de Porter</strong>, la <i>Amenaza de Productos Sustitutos</i> fue miopícamente catalogada como "ciencia ficción a 20 años". La aceleración algorítmica y el apoyo estatal extranjero lograron adelantar esta disrupción a la vuelta de la esquina. 
              El blindaje primario corporativo fue desvirtuado: La monumental escala estructural ya no opera primariamente como una Barrera Infranqueable de Entrada. Ha mutado patológicamente; se ha transformado en un ancla de inflexibilidad absoluta que niega toda pivotación técnica hacia el nuevo régimen estructural que demanda el mercado (Solid State Density).
            </p>
          </section>
          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <AlignVerticalJustifyStart className="mr-3 h-8 w-8"/> Disonancia de Costos Hundidos y Destrucción de EVA
            </h4>
            <p>
              El Valor Agregado Económico (Economic Value Added) es una métrica despiadada dictada por la fórmula <code>(ROIC - WACC) * Capital Invertido</code>. Al defender el inmenso CAPEX irrecuperable ('Escalada de Compromiso Irreflexiva'), el directorio ha omitido que las depreciaciones hundidas en infraestructura especializada carecen de valor libre residual significativo. Negarse a registrar contablemente la devaluación (Impairment) inmediata engaña el estado de resultados aparente, mientras encarece artificialmente el costo ponderado de financiamiento en los mercados de bonos que olfatean el declive (riesgo beta en alza).
            </p>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-gray-50 p-6 rounded-lg border shadow-inner">
            <h4 className="font-bold text-xl flex items-center mb-4 text-[#A51C30]">
              <Activity className="mr-2 h-6 w-6"/> Crossover Agónico: Intersección ROIC vs WACC
            </h4>
            <div className="bg-white p-4 rounded shadow-sm">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={roicData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip wrapperClassName="font-sans" />
                  <Legend />
                  <ReferenceLine y={0} stroke="#000" />
                  <Bar dataKey="roic" name="ROIC Nominal (%)" fill="#A51C30" />
                  <Bar dataKey="wacc" name="Costo de Capital WACC (%)" fill="#111827" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg border shadow-inner">
            <h4 className="font-bold text-xl flex items-center mb-4 text-[#111827]">
              <Target className="mr-2 h-6 w-6"/> Composición Asimétrica del Gasto de Capital (CAPEX)
            </h4>
            <div className="bg-white p-4 rounded shadow-sm flex flex-col justify-center">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Tooltip wrapperClassName="font-sans" />
                  <Legend />
                  <Pie data={capexData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                    {capexData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <p className="mt-2 text-xs text-gray-500 font-bold border-t pt-2 text-center">Un irrisorio 8% dictamina el fututo, mientras un letal 72% de la infraestructura yace como lastre contable depreciante sin horizonte productivo premium.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 border-l-4 border-[#111827] bg-[#A51C30] text-xl font-semibold italic mt-12 rounded-r-lg text-white font-mono shadow-2xl tracking-tighter">
        &gt; C_LEVEL_OVERRIDE_NOTICE: El orgullo corporativo no inmuniza frente a la axiomática matemática del retorno financiero libre. Cuando la curva inexorable de tu WACC interseca y atraviesa la cima perforante de tu decrépito ROIC, mantienes tu imperio en zombificación sostenida. Cada nuevo gigavatio exportado no forja dividendos, transfiere directamente e incinerada de facto la riqueza patrimonial retenida. No intentes construir un mejor carruaje dominado el ecosistema fiduciario ante el motor de inercia y combustión incandescente.
      </div>
    </div>
  ),
  questions: [
    { q: "NIVEL 1: Según el análisis pormenorizado del texto, ¿qué factor exógeno precipita el declive competitivo incuestionable de esta corporación?", options: ["Expropiación gubernamental paulatina por impuestos ocultos.", "Escasez geológica absoluta e inminente de los yacimientos mundiales de litio.", "El desarrollo viabilizado comercialmente de las matrices energéticas de baterías en estado sólido.", "Conflictos armados asimétricos desastrosos en las regiones extractivas mineras exclusivas."], a: 2 },
    { q: "NIVEL 1: Visualizando el desempeño reportado en el 'Crossover Agónico' en 2024, ¿cuál es el diagnóstico terminal evidenciado por el tablero métrico de inversiones?", options: ["El Margen de Retorno (ROIC) colapsó estructuralmente al 4%, volviéndose impotente frente a la obligación costosa ineludible del capital (WACC) ascendente estresado en 12.5%.", "Las gigafactorías experimentaron un pico de producción interino inflando el margen neto a valores positivos engañosos.", "La recesión aplacó la demanda bajando simétricamente tanto el WACC como el ROIC, manteniendo una homeostasis patrimonial paralela a largo plazo.", "El capital libre retenido superó los requerimientos marginales en desuso constante permitiendo recompra cíclica de las acciones minoritarias."], a: 0 },
    { q: "NIVEL 2: La disonancia cognitiva a nivel de la junta de accionistas se encarna fundamentalmente en la persistente reticencia y fobia a desprenderse del modelo caduco porque:", options: ["Carecen absolutamente de ingenieros expertos dotados en innovación en I+D (que representa el 0% irónicamente).", "Son seducidos irracionalmente por el inmenso volumen del capital comprometido pretérito irrecuperable (Falacia de los Costos Hundidos) priorizando la conservación óptica de los balances para el accionista ignorante.", "Son acorralados contractualmente a nivel de regulaciones ambientales transnacionales forzosas intergubernamentales.", "Consideran el modelo Abell vigente en todo mercado geográfico en vías de desarrollo ignorando la tecnología de estado sólido permanentemente por orgullo."], a: 1 },
    { q: "NIVEL 2: Las 'Gigafactorías Liquidas Obsoletas' constituyen un 72% del CAPEX de capital acumulado e invertido. ¿Por qué es un error letal de evaluación financiera continuar inyectándoles presupuesto operativo de mantenimiento intensivo?", options: ["Porque incurre inmediatamente en la dilución del margen contable ante amortización lineal y acelerada por la tributación marginal.", "Porque es un costo irremediablemente precluido, y destinar un dólar de liquidez fresca subóptima al activo muerto priva de oxígeno a la migración ineludible hacia horizontes viables de alta plusvalía emergente como el Estado Sólido.", "Porque fomenta la canibalización y obsolescencia programada entre las divisiones mecánicas redundantes de la firma transnacional matriz.", "Porque no están permitidas operativamente y las subvenciones son ilegales al tratarse de un Trust monopólico encubierto."], a: 1 },
    { q: "NIVEL 3: Un axioma irrefutable de la teoría avanzada de finanzas comparativas e institucionales (Economic Value Added - EVA) dicta que cuando la ecuación ROIC < WACC se manifiesta incuestionablemente de forma sostenible proyectada:", options: ["El 'Growth Rate' o la mera aceleración de ingresos adicionales por ventas expansivas solo acelerará e incrementará dramáticamente la velocidad sistemática real de destrucción perpetua del valor económico integral del patrimonio fundacional sostenido.", "El corporativo debe duplicar drásticamente los subsidios a través de emisiones masivas de bonos de chatarrería de alto rendimiento logrando atajar las hemorragias operativas latentes estructurales subyacentes.", "El Estado de Flujos de Efectivo Operativo y Bruto mostrará un beneficio inmaculado ilusorio inquebrantable si tan sólo reducen la nómina en los procesos críticos.", "Las acciones subirán indudablemente ya que el mercado bursátil contemporáneo castiga el I+D por falta de disciplina a corto plazo recompensando los flujos obsoletos."], a: 0 },
    { q: "NIVEL 3: Al evaluar este caso, un analista de la red McKinsey afirma que los gigantes industriales a menudo perecen en disrupciones de este nivel de gravedad debido principalmente a una rigidez e inflexibilidad encarnadas en su núcleo. ¿Qué es este núcleo estructural que pasó de salvaguarda (Fuerzas de Porter) a barrera ancla limitante insalvable?", options: ["Las patentes obsoletas caducas y sus consiguientes honorarios minúsculos incesantes y perpetuos.", "La red extensiva descentralizada de micro-productores e influenciadores sociales globales incontrolables.", "La hiper-optimización monolítica cristalizada extrema dedicada hacia un único paradigma singular, el cual ostenta ahora barreras de salida punitivas y costos de liquidación apocalípticos irrealizables a corto plazo disuadiendo el necesario recambio.", "La imposibilidad tecnológica informática temporal de medir el desempeño de su propio WACC a escala hiperactiva."], a: 2 },
    { q: "NIVEL 4: ¿Cuál es el riesgo directo en las percepciones de riesgo fiduciarias de los inversionistas (Beta Sistémico) cuando NovaLithium retiene y prolonga los modelos decrépitos y enmascara subversivamente el reconocimiento contable obligatorio de los deterioros (Impairments) forzosos inminentes de las plantas productivas perdedoras obsoletas?", options: ["Evade a tiempo completo el escrutinio de la ley Sarbanes Oxley encareciendo artificialmente los salarios base del consejo ejecutivo sin mayor supervisión técnica local externa.", "Reduce artificial e inteligentemente sus deudas a capital, obteniendo y manteniendo indefinidamente condiciones laxas asimétricas benévolas.", "Los mercados especializados de bonos e intermediarios, avistando el abismo técnico irreversible, perciben inmensas tensiones de default ocultas, incrementando masivamente los spreads corporativos inflacionando su Costo Marginal de Deuda por consiguiente agravando a la postre implacablemente su métrica mixta obligatoria final del indicador estructural WACC devorando sus opciones últimas.", "Estigmatiza de sobremanera radical su mercadotecnia externa de relaciones públicas induciendo un boicot y rechazo violento por asociaciones internacionales ecologistas neutralizando sus patentes activas internacionales."], a: 2 },
    { q: "NIVEL 4: El reajuste estructural que recomienda un reestructurador agresivo pragmático (Private Equity Model) basará sus preceptos y mandamientos esenciales primarios orientados exclusivamente en efectuar sistemáticamente y dolorosamente un mandato dual que implica inexcusablemente:", options: ["Refinanciaciones dudosas masivas inescrupulosas interconectadas con fondos de arbitraje internacional transitorio, ignorando e inflando a sabiendas las expectativas y reportes prospectivos semestrales venideros del ROIC marginal.", "Retener obcecadamente hasta el amargo fin efervescente toda división existente consolidando monopolios y aplazar sine die el desarrollo marginal para no afectar los dividendos semestrales en curso inalienables del grupo minoritario vulnerable apático.", "Ejecutar dolorosas pero salvavidas Desinversiones Radiales ('Divestitures') urgentes extirpando hemorragias asumiendo pasivos irrecuperables (Evasión Valuación Costos Hundidos) y destinar febrilmente esos fondos líquidos in extremis a reinvertir forzosamente elevando asintóticamente el minúsculo componente residual 8% actual pertinente (I+D de Sustituibles de Vanguardia).", "Vender exclusivamente el nombre subsidiario comercial al extranjero oriental reteniendo obligatoriamente en casa la infraestructura de manufactura muerta para renegociarla eternamente arrendada inútilmente a ensambladores automotrices regionales decrépitos insolventes minúsculos paralelos."], a: 2 },
    { q: "NIVEL 5 (HBS Extreme): Desde un análisis avanzado en Estrategia de Disrupción Tecnológica ('El Dilema del Innovador' de Christensen), NovaLithium ignoró las señales de la nueva ola tecnológica de Solid State previsiblemente porque el marco estructural de validación inicial de su gestión de inversión dependía sistemáticamente de manera erróneamente calibrada y orientada de lo siguiente:", options: ["De someter ciega y obedientemente los prototipos futurísticos frágiles y limitados incipientes al escrutinio implacable inservible y a los estrictos inalcanzables altos umbrales iniciales de retorno porcentajes métricos dictados para la gigantesca cartera base principal oligopólica complaciente (Asimetría en Barreras Iniciales I+D incipiente vs Producción Madura).", "De confiar estricta e ingenuamente sus directrices integrales tecnológicas a una red horizontal desestructurada y altamente ineficiente anárquica regida de forma asincrónica libre conformada de múltiples operarios remotos sin conocimiento.", "Evadir irresponsablemente el estudio científico pormenorizado minucioso microscópico técnico por sobre dimensionar frívolamente las variables exclusivas del flujo cambiario y fluctuaciones de la bolsa subyacente derivativa abstracta.", "Ignorar perversamente todo precepto regulatorio monopolístico gubernamental ambiental arriesgando multas devastadoras impredecibles catastróficas por negligencia técnica dolosa generalizada imperdonable insustentable perpetua prolongada indefinida a su conveniencia corporativa de momento transitoria infundada criminalizada penada por los organismos transnacionales de justicia corporativa globalizada inexperta corrupta burocrática ineficiente lenta parcial disfuncional inefectiva insípida inconsistente incongruente."], a: 0 },
    { q: "NIVEL 5 (MIT Sloan Elite): Si NovaLithium persiste renuente a pivotar bajo la justificación argumentada empírica infundada y auto recetada del abrumador y colosal lastre contable en libros, ¿Cómo se denomina con exactitud quirúrgica fenomenológica aquella distorsionante y ruinosa disfunción técnica donde la toma racional de medidas a valor prospectivo marginal asimilando la contabilidad moderna a valor de oportunidad está siendo corrompida por el registro fiduciario retrospectivo emocional?", options: ["La Paradoja Invertida Estructural de Leontief sobre Dotación Interdisciplinaria Constante en Factores Subyacentes Operativos en entornos elásticos paralelos transnacionales.", "La Tesis Fundacional Hipotética y Teórica de Indiferencia Constante Universal Marginal Decreciente de Modigliani-Miller Ponderada Asintótica Constante.", "Escalada de Compromiso Irreflexiva e Irracional vinculada al Sesgo Emocional Categórico Intrínseco Persistente Desinformativo inherente en la Tragedia Absoluta Analítica Subjetiva Cognitiva Patológica Administrativa del 'Concepto y Efecto Subjetivo de Trampa Englobante del Costo Sumido Estocástico Abstracto Inherente a la Negación Introspectiva Prospectiva Incurable Humana Sistemática Retardada Desesperada'.", "Equiprobabilidad de Superposiciones Analíticas Abstractas Indistintas Discrecionales en Flujos Marginales Diferidos Equivalentes Subrogados Inherentes y Variables de Ajustes Retardados Perenne Condicional Constante Monotónico Dinámico Marginal Oscilatorio Constante Subyacente Perpetuo Estacionario Aleatorio Desestructurado Sublimado Diferido Abstracto Intangible Residual Intangible Volátil Impreciso Irreconciliable."], a: 2 },
    { q: "NIVEL 6: En el punto matemático preciso donde el coste promedio (WACC) corta al ROIC hacia el alza, el múltiplo transaccional EV/CE (Enterprise Value to Capital Employed) de la unidad de negocio debería converger teóricamente hacia:", options: ["Valores mayores a 2.0x, premiando el tamaño total.", "Exactamente 1.0x, porque cada dólar nuevo invertido no genera ni destruye valor extra por sobre lo exigido, haciendo que el mercado se niegue a pagar una prima sobre el capital contable duro.", "Cero absoluto, anunciando quiebra instántanea.", "Valores negativos, indicando capital flotante ilusorio."], a: 1 },
    { q: "NIVEL 6: La 'Destrucción Continua de Valor' (Negative EVA) financiada sostenidamente con endeudamiento bancario a tasas flotantes altas desencadenará obligatoriamente a mediano plazo un fenómeno severo conocido como:", options: ["Burbuja de crecimiento espontáneo inorgánico.", "Consolidación de monopolio asimétrico global.", "Espiral de la Muerte del Apalancamiento (Covenants Breach): donde la caída del EBITDA activa cláusulas de aceleración bancarias (Debt Covenants) forzando liquidaciones a precio de remate (Fire Sales) de los activos sanos para cubrir a los acreedores senior.", "Opciones Reales de Expansión Diferida perpetuas sin coste base real subyacente derivado secundario."], a: 2 },
    { q: "NIVEL 7: El Impairment masivo (deterioro) de la cuenta de propiedades (Gigafactorías) genera un impacto devastador en el Estado de Resultados ('Net Income'). Sin embargo, ¿cuál es el verdadero flujo de efectivo (Cash Flow) directo inmediato de registrar este reconocimiento contable masivo en el período actual?", options: ["Un egreso masivo de caja por salida de bancos a tenedores.", "Cero salidas tangibles ($0). Es un cargo 'Non-Cash' puro (asiento de papel) que de hecho, al golpear la utilidad neta antes de impuestos, genera un Escudo Fiscal positivo (Tax Shield) incrementando el flujo operativo real del período.", "Flujo operativo negativo perpetuo irrecuperable con multas indexadas.", "Ingresos extraordinarios por subvenciones gubernamentales directas inmedibles."], a: 1 },
    { q: "NIVEL 7: El Directorio asume que como el 72% de la inversión ya está 'Gastada' (Sunk Cost), producir marginalmente es correcto mientras cubran costos variables (Contribution Margin > 0). ¿Cuál es la trampa financiera corporativa de largo plazo para el accionista si la tecnología ya quedó rezagada?", options: ["Incremento impositivo marginal excesivo insostenible globalmente por importación de software.", "Fomenta donativos hostiles imprevistos no aprobados.", "El activo inmovilizado atrapa e inhabilita el flujo de caja operativo interrumpiendo radicalmente el reciclaje de capital. Aunque el margen bruto sea ligeramente positivo, no alcanza a cubrir la depreciación de reposición, generando una descapitalización invisible crónica o 'Hollowing Out'.", "Aumentan dramáticamente las ganancias cambiarias irreales indexadas."], a: 2 },
    { q: "NIVEL EXTREMO: El WACC superó al ROIC en gran parte porque el 'Riesgo Sistemático' (Beta) del modelo obsoleto repuntó violentamente según el modelo CAPM. ¿Qué significa teóricamente que un bloque industrial sólido adquiera de pronto un riesgo sistemático hiperactivo análogo a un derivado tóxico?", options: ["Que correlaciona milagrosamente a la baja asegurando bonos del tesoro estatales.", "Que los ingresos se volvieron perfectamente inelásticos, estables e inmunizados al ciclo económico global mitigando la volatilidad sectorial interbancaria periférica.", "Que operativamente se transformó en un 'Deep out-of-the-money put'; una exposición binaria apalancada donde cualquier ligera variación bajista en precios destruye asimétricamente el capital de capital (Equity) residual remanente amplificando masivamente su vulnerabilidad direccional de mercado.", "Que es imposible de calcular matemáticamente requiriendo inteligencia artificial cuántica extraída de entes foráneos universales incomprensibles paralelos ilógicos irracionales dogmáticos."], a: 2 }
  ]
};
