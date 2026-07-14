import 'dotenv/config'
import { prisma } from '../src/lib/prisma'

async function main() {
  console.log('A preparar a injeção do Exame Oficial de 25 Questões...')

  // Criar uma trilha dedicada para o exame para manter as coisas isoladas
  const examTrack = await prisma.track.upsert({
    where: { slug: 'simulador-oficial-hcia' },
    update: {},
    create: {
      title: 'Simulador Oficial HCIA-Datacom',
      slug: 'simulador-oficial-hcia',
      description: 'Simulador com 25 questões avançadas e casos práticos de laboratório.',
      color: '#ff9100',
      orderIndex: 999,
      isActive: false // Invisível nas trilhas normais, usado apenas pelo backend de exame
    }
  })

  let examModule = await prisma.module.findFirst({
    where: { title: 'Exame Oficial Simulador', trackId: examTrack.id }
  })

  if (!examModule) {
    examModule = await prisma.module.create({
      data: {
        title: 'Exame Oficial Simulador',
        description: 'Pool de 25 perguntas do Exame Oficial HCIA.',
        orderIndex: 1,
        trackId: examTrack.id
      }
    })
  }

  // Apagar as perguntas anteriores se existirem (para evitar duplicados ao correr novamente)
  await prisma.quiz.deleteMany({
    where: { moduleId: examModule.id }
  })

  const examQuestions = [
    // --- IP Addressing & Subnetting ---
    {
      question: 'Dada a rede 192.168.1.0/26, qual é o endereço de broadcast e quantos hosts válidos existem por sub-rede?',
      options: [
        { text: 'Broadcast: 192.168.1.63, Hosts: 62', isCorrect: true },
        { text: 'Broadcast: 192.168.1.64, Hosts: 64', isCorrect: false },
        { text: 'Broadcast: 192.168.1.127, Hosts: 62', isCorrect: false },
        { text: 'Broadcast: 192.168.1.255, Hosts: 254', isCorrect: false }
      ]
    },
    {
      question: 'Um host tem o IP 172.16.45.14/22. Qual é o endereço da sub-rede a que pertence?',
      options: [
        { text: '172.16.44.0', isCorrect: true },
        { text: '172.16.45.0', isCorrect: false },
        { text: '172.16.40.0', isCorrect: false },
        { text: '172.16.0.0', isCorrect: false }
      ]
    },
    {
      question: 'Qual dos seguintes blocos IPv6 é reservado para endereços Link-Local?',
      options: [
        { text: 'FE80::/10', isCorrect: true },
        { text: 'FC00::/7', isCorrect: false },
        { text: '2000::/3', isCorrect: false },
        { text: 'FF00::/8', isCorrect: false }
      ]
    },
    {
      question: 'Ao configurar uma interface serial point-to-point, qual é a máscara de sub-rede mais eficiente a utilizar para poupar IPs?',
      options: [
        { text: '255.255.255.252 (/30)', isCorrect: true },
        { text: '255.255.255.248 (/29)', isCorrect: false },
        { text: '255.255.255.255 (/32)', isCorrect: false },
        { text: '255.255.255.0 (/24)', isCorrect: false }
      ]
    },
    {
      question: 'Qual o tamanho do cabeçalho base do IPv6 e quantos campos tem, em comparação com o IPv4?',
      options: [
        { text: '40 Bytes, 8 campos (tamanho fixo, cabeçalho simplificado)', isCorrect: true },
        { text: '20 Bytes, 8 campos', isCorrect: false },
        { text: '60 Bytes, 12 campos', isCorrect: false },
        { text: '40 Bytes, 14 campos', isCorrect: false }
      ]
    },

    // --- Troubleshooting OSPF / Routing ---
    {
      question: 'Estás a fazer troubleshooting num router e corres o comando "display ip routing-table". Vês a entrada: "OSPF 10.1.1.0/24 110 50 D 192.168.1.2 GE0/0/1". O que significam os valores "110" e "50"?',
      options: [
        { text: '110 é a Preferência (Administrative Distance na Huawei) e 50 é a Métrica (Cost).', isCorrect: false },
        { text: '110 é a Preferência de rota OSPF externa, 50 é o ID do processo.', isCorrect: false },
        { text: '10 é a Preferência padrão do OSPF na Huawei, logo a entrada é suspeita e pode referir-se a outro vendor (ex: Cisco usa 110).', isCorrect: true },
        { text: '110 é o custo da rota e 50 é o número de saltos.', isCorrect: false }
      ]
    },
    {
      question: 'Ao executar "display ospf peer", o estado de um vizinho OSPF na rede Broadcast fica preso em "2-Way". Porquê?',
      options: [
        { text: 'Ambos os routers são DRothers (nenhum é DR ou BDR). É o comportamento normal entre DRothers.', isCorrect: true },
        { text: 'Há uma incompatibilidade de MTU entre os routers.', isCorrect: false },
        { text: 'As passwords de autenticação OSPF não coincidem.', isCorrect: false },
        { text: 'Os routers têm Router IDs duplicados.', isCorrect: false }
      ]
    },
    {
      question: 'Qual é o comando necessário para injetar uma rota padrão estática dentro do domínio OSPF na Huawei?',
      options: [
        { text: 'default-route-advertise', isCorrect: true },
        { text: 'import-route static', isCorrect: false },
        { text: 'network 0.0.0.0 0.0.0.0', isCorrect: false },
        { text: 'ospf default-information originate', isCorrect: false }
      ]
    },
    {
      question: 'Se um router OSPF recebe um LSA do tipo 3 (Network Summary LSA), quem gerou originalmente esse LSA?',
      options: [
        { text: 'O ABR (Area Border Router) da área adjacente.', isCorrect: true },
        { text: 'O ASBR (Autonomous System Boundary Router).', isCorrect: false },
        { text: 'O DR (Designated Router) do segmento da rede.', isCorrect: false },
        { text: 'Qualquer router interno da própria área.', isCorrect: false }
      ]
    },
    {
      question: 'Ao configurar uma rota estática flutuante para backup, qual parâmetro deves alterar na configuração?',
      options: [
        { text: 'Aumentar a Preference (Administrative Distance) para ser maior que a rota principal.', isCorrect: true },
        { text: 'Aumentar a Métrica da rota para ser maior que a principal.', isCorrect: false },
        { text: 'Configurar a rota com o parâmetro "backup".', isCorrect: false },
        { text: 'Ativar o BFD na interface da rota estática.', isCorrect: false }
      ]
    },

    // --- Switching / VLANs ---
    {
      question: 'Na configuração "port link-type trunk" num switch Huawei, que comando adicional falta para permitir a passagem de todas as VLANs?',
      options: [
        { text: 'port trunk allow-pass vlan all', isCorrect: true },
        { text: 'port trunk permit vlan all', isCorrect: false },
        { text: 'switchport mode trunk', isCorrect: false },
        { text: 'vlan batch all', isCorrect: false }
      ]
    },
    {
      question: 'Executaste o comando "display stp brief". Vês a porta GE0/0/1 no estado "DISCARDING" com a role "ALTE" (Alternate). O que indica isto?',
      options: [
        { text: 'A porta é um caminho alternativo para a Root Bridge e foi bloqueada para evitar loops.', isCorrect: true },
        { text: 'A porta tem uma falha física no cabo.', isCorrect: false },
        { text: 'A porta foi desligada pelo administrador (shutdown).', isCorrect: false },
        { text: 'A porta está a aguardar negociação do protocolo LACP.', isCorrect: false }
      ]
    },
    {
      question: 'Como funciona o PVID (Port VLAN ID) numa porta de acesso (Access Port) na Huawei ao receber um frame sem tag (untagged)?',
      options: [
        { text: 'Adiciona a tag VLAN correspondente ao PVID da porta e encaminha o frame.', isCorrect: true },
        { text: 'Descarta o frame porque as portas de acesso apenas aceitam frames com tag.', isCorrect: false },
        { text: 'Encaminha o frame sem tag para a CPU para processamento de exceção.', isCorrect: false },
        { text: 'Apenas adiciona a tag se o STP estiver em modo Forwarding.', isCorrect: false }
      ]
    },
    {
      question: 'Ao configurar Eth-Trunk (Link Aggregation), que comando força a agregação a usar LACP em vez de modo Manual Load Balance?',
      options: [
        { text: 'mode lacp-static', isCorrect: true },
        { text: 'mode active', isCorrect: false },
        { text: 'lacp enable', isCorrect: false },
        { text: 'channel-group 1 mode active', isCorrect: false }
      ]
    },
    {
      question: 'Qual das seguintes afirmações sobre o protocolo RSTP (Rapid Spanning Tree Protocol) é verdadeira?',
      options: [
        { text: 'Introduz as funções Edge Port e Alternate Port, reduzindo o tempo de convergência para sub-segundos.', isCorrect: true },
        { text: 'O tempo máximo de convergência é garantido em 50 segundos, tal como no STP normal.', isCorrect: false },
        { text: 'Suporta balanceamento de carga por VLANs através de múltiplas instâncias.', isCorrect: false },
        { text: 'Usa apenas mensagens BPDU do tipo TCN (Topology Change Notification).', isCorrect: false }
      ]
    },

    // --- ACLs (Access Control Lists) ---
    {
      question: 'Pretendes criar uma ACL Avançada na Huawei para bloquear o tráfego HTTP. Qual é o ID correto para iniciar a ACL e a wildcard mask de um único host (10.1.1.1)?',
      options: [
        { text: 'ID: 3000, Wildcard: 0.0.0.0', isCorrect: true },
        { text: 'ID: 2000, Wildcard: 0.0.0.0', isCorrect: false },
        { text: 'ID: 3000, Wildcard: 255.255.255.255', isCorrect: false },
        { text: 'ID: 4000, Wildcard: 0.0.0.255', isCorrect: false }
      ]
    },
    {
      question: 'Ao escrever a regra "rule deny source 192.168.1.0 0.0.0.255" numa ACL aplicada no "inbound" de uma interface, o que acontece ao tráfego?',
      options: [
        { text: 'Qualquer pacote proveniente da rede 192.168.1.0/24 que entre na interface será descartado.', isCorrect: true },
        { text: 'Qualquer pacote com destino à rede 192.168.1.0/24 será descartado ao sair da interface.', isCorrect: false },
        { text: 'Apenas o IP 192.168.1.0 será bloqueado.', isCorrect: false },
        { text: 'O tráfego é permitido pois a regra não especifica o protocolo.', isCorrect: false }
      ]
    },
    {
      question: 'Na configuração de ACLs na Huawei, se um pacote não corresponder a NENHUMA das regras definidas na ACL, qual é a ação padrão aplicada no tráfego de passagem?',
      options: [
        { text: 'Permitir (Permit All) em filtragem de tráfego (traffic-filter), mas Deny em NAT ou Route-Policy.', isCorrect: true },
        { text: 'Bloquear sempre (Implicit Deny All), tal como nos equipamentos Cisco.', isCorrect: false },
        { text: 'O pacote é descartado e gera um ICMP Host Unreachable.', isCorrect: false },
        { text: 'O pacote entra em loop até que o TTL chegue a zero.', isCorrect: false }
      ]
    },
    {
      question: 'Qual comando deve ser usado para aplicar a acl 2000 no tráfego de entrada de uma interface GigabitEthernet?',
      options: [
        { text: 'traffic-filter inbound acl 2000', isCorrect: true },
        { text: 'ip access-group 2000 in', isCorrect: false },
        { text: 'packet-filter 2000 inbound', isCorrect: false },
        { text: 'apply acl 2000 inbound', isCorrect: false }
      ]
    },
    {
      question: 'Para bloquear tráfego Telnet do IP 10.0.0.5 para o servidor 192.168.1.100, qual regra de ACL 3000 está correta?',
      options: [
        { text: 'rule deny tcp source 10.0.0.5 0 destination 192.168.1.100 0 destination-port eq 23', isCorrect: true },
        { text: 'rule deny ip source 10.0.0.5 0 destination 192.168.1.100 0 port eq 23', isCorrect: false },
        { text: 'rule deny telnet source 10.0.0.5 0 destination 192.168.1.100 0', isCorrect: false },
        { text: 'rule deny tcp source 10.0.0.5 0.0.0.0 destination 192.168.1.100 0.0.0.0 eq telnet', isCorrect: false }
      ]
    },

    // --- Network Services (DHCP, NAT, etc) ---
    {
      question: 'Em NAT na Huawei, qual é o termo usado para descrever o tipo de NAT que traduz múltiplos IPs privados para um único IP público usando diferentes portas (PAT)?',
      options: [
        { text: 'Easy IP ou NAPT (Network Address Port Translation)', isCorrect: true },
        { text: 'NAT Server', isCorrect: false },
        { text: 'Static NAT', isCorrect: false },
        { text: 'Dynamic NAT sem portas (No-PAT)', isCorrect: false }
      ]
    },
    {
      question: 'Executaste "display ip pool name LAN_POOL". O atributo "Conflict" exibe o valor 2. O que isto significa?',
      options: [
        { text: 'O servidor DHCP detetou 2 endereços IP na pool que já estão em uso na rede (ex: ping reply recebido antes de oferecer).', isCorrect: true },
        { text: 'Existem 2 clientes DHCP tentando usar o mesmo MAC Address.', isCorrect: false },
        { text: 'O servidor DHCP tem um conflito de configuração com outro servidor na rede.', isCorrect: false },
        { text: 'A pool não pode alocar 2 IPs devido a esgotamento (Exhaustion).', isCorrect: false }
      ]
    },
    {
      question: 'Qual comando é obrigatório para ativar globalmente o serviço DHCP num router Huawei antes de criar qualquer pool?',
      options: [
        { text: 'dhcp enable', isCorrect: true },
        { text: 'ip dhcp pool start', isCorrect: false },
        { text: 'service dhcp', isCorrect: false },
        { text: 'system-view dhcp start', isCorrect: false }
      ]
    },
    {
      question: 'No processo DORA do DHCP, quais mensagens são enviadas em broadcast por omissão?',
      options: [
        { text: 'Discover e Request (enviadas pelo cliente).', isCorrect: true },
        { text: 'Apenas a mensagem Discover.', isCorrect: false },
        { text: 'Offer e Ack (enviadas pelo servidor).', isCorrect: false },
        { text: 'Todas as mensagens DORA são broadcast.', isCorrect: false }
      ]
    },
    {
      question: 'Como configuras um "Port Forwarding" (Mapeamento de porta do IP Público para um servidor web privado 10.1.1.80:80) na Huawei?',
      options: [
        { text: 'nat server protocol tcp global current-interface 80 inside 10.1.1.80 80', isCorrect: true },
        { text: 'nat outbound 2000 address-group 1', isCorrect: false },
        { text: 'ip nat inside source static tcp 10.1.1.80 80 interface GigabitEthernet0/0/1 80', isCorrect: false },
        { text: 'nat static global current-interface inside 10.1.1.80', isCorrect: false }
      ]
    }
  ]

  console.log(`A criar ${examQuestions.length} perguntas...`)
  let count = 0
  for (const q of examQuestions) {
    await prisma.quiz.create({
      data: {
        question: q.question,
        moduleId: examModule.id,
        options: {
          create: q.options.map(opt => ({
            optionText: opt.text,
            isCorrect: opt.isCorrect
          }))
        }
      }
    })
    count++
  }

  console.log(`Feito! Injetadas ${count} questões avançadas de exame.`)
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })
