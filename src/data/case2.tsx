import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, ReferenceLine } from 'recharts';
import { Anchor, ShieldAlert, Activity, TrendingDown, Layers } from 'lucide-react';
import { CaseStudy } from '../types';

const supplyData = [
  { month: 'Ene', freight: 1200, leadTime: 30, margin: 30 },
  { month: 'Feb', freight: 1250, leadTime: 32, margin: 28 },
  { month: 'Mar', freight: 8500, leadTime: 65, margin: 5 },
  { month: 'Abr', freight: 9200, leadTime: 85, margin: -4 },
  { month: 'May', freight: 11000, leadTime: 110, margin: -15 },
  { month: 'Jun', freight: 15000, leadTime: 140, margin: -35 },
];

const marketShare = [
  { name: 'OmniLogistics', share22: 45, share24: 15 },
  { name: 'Nearshore Rival', share22: 12, share24: 48 },
  { name: 'Micro Locales', share22: 18, share24: 25 },
];

export const CASE_2: CaseStudy = {
  id: "case-2",
  shortTitle: "Caso 2: OmniLogistics",
  title: "Caso 2: El Cisne Negro Logístico y el Colapso Computacional del 'Just-In-Time'",
  content: (
    <div className="space-y-10 font-serif leading-relaxed text-lg text-gray-800 w-full animate-fade-in">
      <div className="bg-[#111827] text-white p-8 rounded-lg shadow-2xl border-l-[6px] border-[#D4AF37]">
        <h3 className="text-[#D4AF37] font-bold text-xl tracking-wider mb-4 uppercase flex items-center">
          <Layers className="mr-3 h-6 w-6"/> Abstracto Ejecutivo Extendido
        </h3>
        <p className="text-gray-300 text-justify">
          OmniLogistics, el gigante de la provisión de B2B e-commerce, sacrificó su resiliencia sistémica en el implacable altar del Retorno sobre Activos (ROA o ROIC). 
          Durante una década, empujaron su cadena de suministro hacia la frontera extrema del modelo <strong>Just-In-Time (JIT)</strong> o "Inventario Cero". Eliminaron estratégicamente sus almacenes de contingencia locales para optimizar brutalmente el Capital de Trabajo Neto. 
          Al operar bajo supuestos de fricción logística cero (un entorno sin volatilidad), lograron eficiencias récord. Sin embargo, un evento macroeconómico impredecible en los estrechos marítimos estranguló la capacidad de transporte global. 
          Al desnudarse de amortiguadores ('buffers'), OmniLogistics se enfrentó al "Efecto Látigo" (Bullwhip Effect) en sentido inverso: falta total de suministro, costos de flete hiper-inflacionarios y una implosión inmediata de su Market Share frente a competidores altamente integrados verticalmente que apostaron por redundancias y el <i>Nearshoring</i>.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="space-y-8 text-justify">
          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <Anchor className="mr-3 h-8 w-8"/> La Fractura PESTEL: Fragilidad Latente
            </h4>
            <p className="mb-4">
              OmniLogistics dependía ciegamente de un entorno <strong>Estable Globalizado (Geopolítico PESTEL)</strong>. Su algoritmo ERP no ponderaba bloqueos de canales críticos ni tensiones bélicas. 
              El disparo del flete multimodal desde el nodo asiático —pasando de $1,200 a $15,000 por TEU— evidenció que la "eficiencia absoluta" albergaba una "fragilidad extrema oculta" (Modelo de Nassim Taleb - Cisnes Negros). La carencia de resiliencia convirtió un problema logístico en un evento de riesgo de insolvencia de capital de trabajo operativo.
            </p>
          </section>
          <section>
            <h4 className="border-b-2 border-gray-200 pb-3 mb-4 font-bold text-2xl flex items-center text-[#A51C30] tracking-wide">
              <ShieldAlert className="mr-3 h-8 w-8"/> Paradoja de Porter: De Titanes a Rehenes
            </h4>
            <p>
              Bajo las <strong>5 Fuerzas de Porter</strong>, ocurrió una inversión de polaridad radical en el poder de negociación. 
              Antes el dictador del mercado de transporte por su inmenso volumen consolidado, la repentina escasez de espacio físico en las navieras transformó a OmniLogistics en un desesperado "Price Taker". 
              Simultáneamente, la <i>Poder de Negociación de los Clientes</i> castigó severamente la marca. Ante las demoras ('Lead Times' astronómicos de más de 140 días), el <strong>Costo de Cambio</strong> (Switching Cost) de sus clientes B2B resultó trivial frente a detener sus líneas de producción y decidieron migrar instantáneamente a proveedores regionales competidores.
            </p>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-gray-50 p-6 rounded-lg border shadow-inner">
            <h4 className="font-bold text-xl flex items-center mb-4">
              <Activity className="mr-2 h-6 w-6 text-[#A51C30]"/> Dilución Asintótica: Fletes vs Margen
            </h4>
            <div className="bg-white p-4 rounded shadow-sm">
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={supplyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip wrapperClassName="font-sans" />
                  <Legend />
                  <Area yAxisId="left" type="monotone" dataKey="freight" stroke="#A51C30" fillOpacity={0.2} fill="#A51C30" name="Costo Flete por TEU ($)" />
                  <Area yAxisId="right" type="step" dataKey="margin" stroke="#111827" strokeWidth={3} fillOpacity={0} name="Margen de Contribución (%)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg border shadow-inner">
            <h4 className="font-bold text-xl flex items-center mb-4">
              <TrendingDown className="mr-2 h-6 w-6 text-[#D4AF37]"/> Erosión del Vector de Dominancia (Market Share)
            </h4>
            <div className="bg-white p-4 rounded shadow-sm">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={marketShare} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                  <XAxis dataKey="name" className="text-xs font-sans font-bold" />
                  <YAxis />
                  <Tooltip wrapperClassName="font-sans" />
                  <Legend />
                  <Bar dataKey="share22" name="Cuota 2022 (Prefallo)" fill="#111827" />
                  <Bar dataKey="share24" name="Cuota 2024 (Postfallo)" fill="#A51C30" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-xs text-gray-600 px-2 text-justify">
              <strong>Corolario Estratégico:</strong> El rival <i>Nearshore</i> sacrificó eficiencia de flujos de capital desde 2020 para construir redundancia territorial (Almacenes Nacionales) previniendo shocks estocásticos. El mercado premia la confiabilidad sobre el subsidio en precios en escenarios de pánico.
            </p>
          </div>
        </div>
      </div>
      <div className="p-8 border-l-4 border-[#A51C30] bg-[#111827] text-white text-xl font-semibold italic mt-12 rounded-r-lg shadow-2xl tracking-wide leading-relaxed">
        "La falacia de la optimización convexa: El apalancamiento despiadado bajo supuestos Just-In-Time elimina la 'holgura organizativa'. Te otorga márgenes inigualables en mares calmos, pero transforma invariablemente tu robusta Cadena de Valor en cristal puro ante el primer evento de 'Cola Gorda' estocástica."
      </div>
    </div>
  ),
  questions: [
    { q: "NIVEL 1: ¿Cuál fue la omisión fundamental en la estrategia de expansión de modelo JIT (Inventario Cero) en OmniLogistics?", options: ["Desestimar el impacto del marketing de los competidores asiáticos.", "Eliminar por completo los almacenes intermedios, anulando márgenes de seguridad frente a cuellos de botella macroeconómicos externos.", "Contratar consultorías caras de gestión sin integrar la IA adecuadamente.", "Ignorar las fluctuaciones en las tasas impositivas al consumo directo."], a: 1 },
    { q: "NIVEL 1: Según el marco de Riesgos PESTEL detallado, el suceso detonante que cortó las rutas se clasifica exclusivamente como:", options: ["Ecológico/Ambiental sistémico.", "Socio-Cultural (Huelgas sectoriales).", "Geopolítico (Crisis de Estrechos/Marítima y tensiones derivadas).", "Tecnológico (Ransomware masivo a navieras)."], a: 2 },
    { q: "NIVEL 2: Analizando la Dinámica de Porter y los conceptos de switching costs, ¿por qué los clientes institucionales (B2B) abandonaron tan abruptamente la marca?", options: ["El costo de cambio era tan alto que preferían la quiebra antes que seguir con la marca.", "Porque sus clientes finales no distinguen marcas de distribuidores intermediarios.", "Porque el costo de mantener la línea de ensamblaje productiva inactiva superó inmensamente cualquier penalidad o lealtad contractual preexistente.", "Adquirieron flotas propias de cargueros marítimos evadiendo los fletes."], a: 2 },
    { q: "NIVEL 2: Desde una perspectiva conceptual de la Ventaja Competitiva sostenida, el evento del Cisne Negro destruyó la principal propuesta de valor de la compañía, la cual ostentaba ser:", options: ["Confiabilidad total y entrega garantizada al consumidor final.", "Diferenciación tecnológica por la plataforma de software propietaria.", "Liderazgo en Costos Global por consolidación hiper-optimizada y economías de escala.", "Alianzas estratégicas inviolables y exclusividad de patentes físicas."], a: 2 },
    { q: "NIVEL 3: Con base en la matriz gráfica, en pleno pico del Lead Time en JUNIO, la caída del margen de contribución alcanzó aproximadamente:", options: ["Break-even marginal (0%).", "-15% destruyendo utilidad neta pero manteniendo flujo bruto positivo.", "-35% devorando la viabilidad misma de cada ciclo operativo transaccional.", "Solamente se contrajo hasta un respetable +5%."], a: 2 },
    { q: "NIVEL 3: Considerando el concepto de 'Nearshoring', la posición estratégica que permitió a 'Nearshore Rival' triplicar su Market Share (del 12% al 48%) se apoyaba directamente en:", options: ["Externalizar totalmente el software y centrarse en servicio in-situ.", "Localizar los nodos de acopio, distribución o ensamble geográficamente adyacentes al mercado final de demanda, aislando el trayecto transoceánico de la entrega al cliente final.", "Dumping agresivo (venta por debajo del costo marginal) patrocinado por estados intervencionistas orientales.", "Compra de la cartera de clientes de OmniLogistics en los juzgados concursales."], a: 1 },
    { q: "NIVEL 4: ¿Cómo aplica el concepto de 'Efecto Látigo Inverso' (Supply-Shock Bullwhip) al fracaso corporativo en este modelo específico?", options: ["Ligera variación en promociones B2C causa disrupciones gigantes en manufactura periférica.", "Oscilaciones de inventario por mala precisión de la demanda por parte de los minoristas finales.", "Un estrangulamiento radical en la fuente primaria imposibilita la amortiguación secuencial, transmitiendo un desabastecimiento exponencial corriente abajo hacia cada operador dependiente obligando la parálisis forzosa.", "La inflación empuja los precios nominales induciendo falsos márgenes ficticios."], a: 2 },
    { q: "NIVEL 4: El Capital de Trabajo Neto (NWC) es crítico. En el modelo histórico JIT, OmniLogistics generaba valor al mantener NWC cercano a cero o negativo. En la nueva realidad, se descubrió que este 'flujo de caja excelente' era estructuralmente equivalente a:", options: ["Una opción de compra 'Call OOTM' (Out-Of-The-Money) sobre el crudo.", "Un exceso de liquidez inutilizada y desaprovechada fiduciariamente.", "Vender seguros baratos asumiendo 'riesgo sistemático ciego': se recolecta liquidez sin costo en un entorno benévolo y se absorbe el daño ruinoso total en un evento de riesgo extremo imprevisto.", "Incrementos inorgánicos no detectables del patrimonio de accionistas base."], a: 2 },
    { q: "NIVEL 5 (HBS Framework): En la dicotomía eficiencia vs resiliencia de la red de suministro globalizada contemporánea (Global Supply Chain Dynamics), OmniLogistics representa una falla de arquitectura organizacional caracterizable como:", options: ["Optimización miope local no estocástica: diseñaron la matemática operativa con variables deterministas invariables en una frontera de Pareto teórica, asumiendo una desviación estándar igual a cero en fricción externa.", "Subinversión crónica en marketing omnicanal (B2B2C) e inteligencia emocional del personal aduanero.", "Falta de descentralización de la junta directiva en una estructura de matriz regional horizontalizada.", "Infelicidad productiva derivada de un control sindical opresivo en puertos asiáticos originarios."], a: 0 },
    { q: "NIVEL 5 (MIT Sloan): Si usted asume el rol de Consultor Restructurador Principal post-crisis para OmniLogistics, ¿cuál es el mandato operativo y directivo matemáticamente sensato para refundar y asegurar la supervivencia corporativa a largo plazo?", options: ["Incrementar exponencialmente sus algoritmos predictivos para JIT2.0 e intentar prever eventos geopolíticos cisnes negros infaliblemente.", "Abandonar por completo la logística, licenciarse en capital de riesgo (VC) y monetizar la marca residual mediante franquiciamiento irrestricto.", "Asumir estratégicamente una penalidad estructural en el WACC y ROIC a través de la integración selectiva de buffers y nodos físicos intra-continentales (Redundancia Planificada con Análisis de Opciones Reales), ponderando el inventario como primas de seguro operativas y no como mero pasivo estéril.", "Revertir los contratos a los proveedores navieros e iniciar litígios penales en tribunales de derecho internacional marítimo ad-infinitum para recuperar el EBITDA evadido."], a: 2 },
    { q: "NIVEL 6: Si OmniLogistics estructuralmente usaba un Capital de Trabajo (NWC) cercano a cero bajo supuestos estables teóricos benévolos, ¿Cuál fue el efecto colateral paradójico y pernicioso de dicha eficiencia matemática extrema cuando los Lead Times cruzaron la barrera inelástica técnica de los 140 días?", options: ["Aumentaron simultáneamente las ganancias por intereses bancarios de los prestamistas.", "Generaron una espiral de insolvencia y asfixia ilíquida inminente, dado que la cuenta de Cuentas por Cobrar desapareció mientras las obligaciones base (Burn Rate) continuaban su goteo.", "Se incrementó el nivel de ROA mágicamente.", "Creó resiliencia indirecta forzando una contracción exitosa del pasivo exigible no garantizado."], a: 1 },
    { q: "NIVEL 6: En el 'Bullwhip Effect' invertido, la volatilidad intrínseca del modelo no nace desde distorsiones downstream, sino en contracción radical upstream. Matemáticamente, ¿qué parámetro del modelo de fórmula 'Economic Order Quantity (EOQ)' es el que se indetermina causando la parálisis integral sistémica?", options: ["El costo predecible de ordenar el lote asumiendo entrega periódica contante (Safety Stock nulo frente a Lead Time tendiente a infinito).", "La tasa de deterioro preadscrito de unidades orgánicas (Decay Rate).", "El coeficiente de correlación de Pearson.", "El costo contable de almacenamiento pasivo mensual."], a: 0 },
    { q: "NIVEL 7: El modelo regionalizado de Nearshoring sacrifica intencionalmente eficiencia marginal pura para conseguir resiliencia estructural. Bajo la teoría corporativa de Opciones Reales (Real Options), este 'sobrecoste' inicial sostenido representa un análogo financiero de:", options: ["Fraude a los accionistas minoritarios.", "La imposición inoportuna previsible de una Prima Opcional OOTM de aseguramiento contra Shocks Exógenos; limitando la optimización máxima a cambio explícitamente de recortar Tail Risks.", "Sobrecapacidad teórica que devorará inevitablemente al negocio.", "Costos muertos por carencia total de IA."], a: 1 },
    { q: "NIVEL 7: El Capital de Trabajo de OmniLogistics se convirtió drástica y repentinamente en un agujero negro de liquidez operativa porque:", options: ["Empezaron a comprar empresas mineras.", "Las Cuentas por Cobrar superaron amortizaciones.", "En un entorno JIT desnudo, un atraso generalizado anula la facturación (Revenue Realization) y colapsa el 'Cash Conversion Cycle' a números negativos insoportables destruyendo el patrimonio circulante.", "Redujeron los salarios anticipadamente."], a: 2 },
    { q: "NIVEL EXTREMO (Sloan Antifragility Dynamics): Desde la antifragilidad sistémica (Taleb), OmniLogistics era de cristal y vulnerable por estar empujado al límite hiper-eficiente. Evaluando el rediseño absoluto, ¿Cuál sería el diseño estocástico mínimo para volver una red corporativa logística tolerante frente al caos asimétrico globalizado?", options: ["Integrar una plataforma robótica que optimice y estire la velocidad nominal de despacho.", "Introducir un nivel calculado intencional medido de Redundancia Evolutiva Descentralizada ('Slack' o Holgura), poseer dualidad multi-focal de proveedores (Near y Off Shore) y diversificar la cadena, canjeando rentabilidad marginal a corto plazo por viabilidad matemática convexa infinita.", "Reducir progresivamente el tamaño logístico y pasar a ser una micro franquicia local.", "Incrementar líneas revolventes bancarias absorbiendo billones sin cuestionar operaciones."], a: 1 }
  ]
};
