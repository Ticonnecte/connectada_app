// import FullScreen from "@/components/fullscreen"
// import { FileUser, BriefcaseBusiness, Hospital } from "lucide-react-native"
// import SearchBarNews from "../../news/home/components/searchBarNews"
// import { useAllSecretariatsViewModel } from "./viewmodel"
// import { Container, SecretariatsRow, SecretariatsSection, Title } from "./styles"
// import { SecretariatsButton } from "./components/secretariatsButton"

// export function AllSecretariatsView(props: ReturnType<typeof useAllSecretariatsViewModel>) {
//   const { handleSendToWork, handleSendToHealthMap, handleSendToHire, handleSendToCemetery } = props
//   return (
//     <FullScreen type="ScrowView">
//       <SearchBarNews />
//       <Container>
//         <SecretariatsSection>
//           <Title>Agricultura</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Agricultor" />

//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Fazendas e granjas" />

//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Programas" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Animais</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Adoção" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Apreensão" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>COPE</Title>
//           <SecretariatsRow>
//             <SecretariatsButton
//               icon={<FileUser size={40} color="#0D4B8C" />}
//               label="Quero contratar"
//               onPress={handleSendToHire}
//             />
//             <SecretariatsButton
//               icon={<BriefcaseBusiness size={40} color="#0D4B8C" />}
//               label="Quero trabalhar"
//               onPress={handleSendToWork}
//             />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Defesa Civil</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Áreas de risco" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Enchentes" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Educação</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Cursos" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Escolas e Matrículas" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Programas" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Profissionais" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Esportes e Lazer</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Aulas" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Clube do Idoso" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Ginásios e Quadras" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Meio Ambiente</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Cuidados com o meio ambiente" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Licenças" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Saneamento Básico" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Mobilidade</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Eventos em vias Públicas" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Sinalização" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Transporte Público" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Transporte Escolar" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Moradia</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Programas" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Obras e Melhorias</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Autorizações" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Melhorias" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Obras" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Saúde</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Agentes de Saúde" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Consultas" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Exames" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Medicamentos" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Profissionais" />
//             <SecretariatsButton
//               icon={<Hospital size={40} color="#0D4B8C" />}
//               label="UBS"
//               onPress={handleSendToHealthMap}
//             />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Urgência" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Vacinas" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Viligância Sanitárias" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Serviço Social</Title>
//           <SecretariatsRow>
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Acolhimento" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Agente Social" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="CAPS" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="CRAS" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Programas" />
//           </SecretariatsRow>
//         </SecretariatsSection>

//         <SecretariatsSection>
//           <Title>Urbanização</Title>
//           <SecretariatsRow>
//             <SecretariatsButton
//               icon={<FileUser size={40} color="#0D4B8C" />}
//               label="Cemitérios"
//               onPress={handleSendToCemetery}
//             />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Iluminação" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Mercados e Feiras" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Praças" />
//             <SecretariatsButton icon={<FileUser size={40} color="#0D4B8C" />} label="Vias Públicas" />
//           </SecretariatsRow>
//         </SecretariatsSection>
//       </Container>
//     </FullScreen>
//   )
// }
