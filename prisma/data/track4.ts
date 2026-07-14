import { TrackData, q } from './types'

export const track4: TrackData = {
  title: 'Serviços de Rede e Segurança',
  slug: 'services-security',
  description: 'DHCP, AAA, ACL e NAT.',
  color: 'var(--red)',
  modules: [
    {
      title: 'DHCP (Dynamic Host Configuration Protocol)',
      description: 'Como atribuir IPs dinamicamente com Pool Global e Interface.',
      labs: [
        {
          title: 'Laboratório Iniciante: Ativação DHCP e Interface Pool',
          theoryContent: 'O router pode alocar IPs aos hosts diretamente na sub-rede de uma interface (Select Interface).',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Ativa o DHCP globalmente no router.', expectedCommand: 'dhcp enable', hint: 'Usa dhcp enable', outputText: 'Info: The operation may take a few seconds. Please wait for a moment.done.' },
            { instruction: 'Acede à interface G0/0/0.', expectedCommand: 'interface GigabitEthernet0/0/0', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/0]' },
            { instruction: 'Coloca um endereço IP (Gateway da LAN): 192.168.1.1/24.', expectedCommand: 'ip address 192.168.1.1 24', hint: 'Usa ip address', outputText: '' },
            { instruction: 'Ativa o servidor DHCP baseando-se no IP da própria interface.', expectedCommand: 'dhcp select interface', hint: 'Usa dhcp select interface', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio: Pool Global de DHCP e Exclusões',
          theoryContent: 'O Pool Global permite gerir alocações DHCP de várias redes de forma centralizada.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Garante que o DHCP está ativo.', expectedCommand: 'dhcp enable', hint: 'Usa dhcp enable', outputText: 'Info: The operation may take a few seconds. Please wait for a moment.done.' },
            { instruction: 'Cria o Pool global "LAN_VENDAS".', expectedCommand: 'ip pool LAN_VENDAS', hint: 'Usa ip pool LAN_VENDAS', outputText: '[Huawei-ip-pool-LAN_VENDAS]' },
            { instruction: 'Configura a rede a atribuir: 10.10.10.0 máscara 255.255.255.0.', expectedCommand: 'network 10.10.10.0 mask 255.255.255.0', hint: 'Usa network <ip> mask <mascara>', outputText: '' },
            { instruction: 'Define o gateway padrão como 10.10.10.254.', expectedCommand: 'gateway-list 10.10.10.254', hint: 'Usa gateway-list', outputText: '' },
            { instruction: 'Define o DNS para 8.8.8.8.', expectedCommand: 'dns-list 8.8.8.8', hint: 'Usa dns-list 8.8.8.8', outputText: '' },
            { instruction: 'Exclui o intervalo de IPs dos servidores locais, do 10.10.10.1 ao 10.10.10.10.', expectedCommand: 'excluded-ip-address 10.10.10.1 10.10.10.10', hint: 'Usa excluded-ip-address <inicio> <fim>', outputText: '' },
            { instruction: 'Sai para a vista de sistema.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Entra na interface conectada a essa LAN (G0/0/1).', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na G0/0/1', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Configura o DHCP para alocar usando a pool global.', expectedCommand: 'dhcp select global', hint: 'Usa dhcp select global', outputText: '' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: DHCP Relay',
          theoryContent: 'Quando o Servidor DHCP está numa sub-rede diferente dos clientes, é necessário usar um Relay Agent.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Ativa o DHCP globalmente.', expectedCommand: 'dhcp enable', hint: 'Usa dhcp enable', outputText: 'Info: The operation may take a few seconds. Please wait for a moment.done.' },
            { instruction: 'Entra na interface LAN de clientes, ex: G0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Ativa a funcionalidade DHCP Relay nesta interface.', expectedCommand: 'dhcp select relay', hint: 'Usa dhcp select relay', outputText: '' },
            { instruction: 'Aponta para o IP do Servidor DHCP (que está na rede 172.16.1.100).', expectedCommand: 'dhcp relay server-ip 172.16.1.100', hint: 'Usa dhcp relay server-ip 172.16.1.100', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        }
      ],
      quizzes: [
        q('Qual é a porta e protocolo de transporte usados por um cliente para enviar pedidos ao Servidor DHCP?', 'UDP porto 67 para o servidor, 68 para o cliente', 'TCP porto 67 e 68', 'UDP porto 53', 'TCP porto 80'),
        q('Identifica a sequência correta das 4 mensagens do processo de alocação de DHCP (Processo DORA):', 'Discover, Offer, Request, Acknowledge', 'Discover, Order, Reply, Acknowledge', 'Demand, Offer, Receive, Accept', 'Discover, Offer, Request, ARP'),
        q('Na mensagem inicial "DHCP Discover", como é enviado o pacote na rede?', 'Como um Broadcast na Camada L2 e L3 (IP Destino 255.255.255.255, MAC FFFF-FFFF-FFFF).', 'Como Multicast focado nos servidores DHCP conhecidos.', 'Como Unicast para o Default Gateway.', 'Em unicast para o endereço 192.168.1.1.'),
        q('Na Huawei, o que faz o comando "dhcp select interface"?', 'Inicia um servidor DHCP usando o endereço e a sub-rede da interface como parâmetros de pool.', 'Seleciona de qual interface o router vai adquirir o seu próprio IP via DHCP.', 'Apaga a configuração DHCP global.', 'Apenas bloqueia pedidos DHCP de outras interfaces.'),
        q('Para que serve o DHCP Relay (Agente de Retransmissão)?', 'Para reencaminhar pedidos de broadcast DHCP como unicast para um servidor DHCP situado noutra rede.', 'Para atuar como firewall bloqueando DHCP Rogue Servers.', 'Para clonar IPs na mesma LAN.', 'Para acelerar o tráfego do DHCP.'),
        q('O que acontece a um PC se não conseguir contacto com um Servidor DHCP?', 'O SO (Windows/MAC) atribui a si próprio um IP APIPA na gama 169.254.x.x.', 'Desliga a placa de rede.', 'Espera infinitamente sem conseguir usar a máquina.', 'Apaga a sua tabela ARP e tenta de novo.'),
        q('O comando "excluded-ip-address" tem a seguinte função num Pool DHCP Huawei:', 'Prevenir que o DHCP atribua IPs específicos do pool a clientes, guardando-os para dispositivos estáticos (ex: impressoras, servidores).', 'Desativar temporariamente o servidor DHCP.', 'Atribuir obrigatoriamente um MAC a um IP.', 'Definir os DNS externos.'),
        q('Por defeito, o tempo de alocação (lease time) de um DHCP na Huawei é de:', '1 dia (86400 segundos)', '10 minutos', '8 horas', 'Nunca expira'),
        q('Como um cliente DHCP avisa que quer renovar o IP quando o tempo de "Lease" atinge 50%?', 'Envia uma mensagem Unicast "DHCP Request" diretamente ao servidor original.', 'Envia um Broadcast "DHCP Discover" para encontrar um novo servidor.', 'Envia um Ping ao Gateway.', 'Pede um "DHCP Release".'),
        q('O comando "display ip pool" mostra:', 'O estado da distribuição de IPs, incluindo endereços usados, livres, em conflito e a configuração geral.', 'A temperatura dos componentes.', 'O estado dos links LACP do servidor.', 'A password local encriptada do utilizador admin.')
      ]
    },
    {
      title: 'ACLs (Access Control Lists)',
      description: 'Filtragem de tráfego, mascaramento e segurança.',
      labs: [
        {
          title: 'Laboratório Iniciante: Criação de ACL Básica',
          theoryContent: 'As ACLs Básicas (2000-2999) filtram apenas com base no IP de Origem.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria uma ACL básica número 2000.', expectedCommand: 'acl 2000', hint: 'Usa acl 2000', outputText: '[Huawei-acl-basic-2000]' },
            { instruction: 'Cria a regra 5 para negar o acesso à rede origem 192.168.1.0/24. Cuidado com a Wildcard Mask!', expectedCommand: 'rule 5 deny source 192.168.1.0 0.0.0.255', hint: 'Usa rule 5 deny source 192.168.1.0 0.0.0.255', outputText: '' },
            { instruction: 'Cria a regra 10 para permitir o resto de todo o tráfego IP de qualquer origem.', expectedCommand: 'rule 10 permit source any', hint: 'Usa rule 10 permit source any', outputText: '' },
            { instruction: 'Sai da vista de ACL.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Verifica a ACL criada.', expectedCommand: 'display acl 2000', hint: 'Usa display acl 2000', outputText: 'Basic ACL 2000, 2 rules\nAcl\'s step is 5\n rule 5 deny source 192.168.1.0 0.0.0.255\n rule 10 permit source any' }
          ]
        },
        {
          title: 'Laboratório Médio: Aplicação de ACL de Filtragem',
          theoryContent: 'As ACLs podem ser aplicadas em interfaces (Traffic-Filter) ou ligadas a outros serviços como o VTY ou o NAT.',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Acede à interface G0/0/1.', expectedCommand: 'interface GigabitEthernet0/0/1', hint: 'Entra na interface', outputText: '[Huawei-GigabitEthernet0/0/1]' },
            { instruction: 'Aplica a ACL 2000 como filtro de entrada (inbound) para os pacotes vindos desta interface.', expectedCommand: 'traffic-filter inbound acl 2000', hint: 'Usa traffic-filter inbound acl 2000', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Entra nas linhas de acesso remoto (VTY 0 4) e aplica a ACL para que os hosts de 192.168.1.0 não possam aceder remotamente.', expectedCommand: 'user-interface vty 0 4', hint: 'Usa user-interface vty 0 4', outputText: '[Huawei-ui-vty0-4]' },
            { instruction: 'Aplica a restrição na entrada das sessões VTY com acl.', expectedCommand: 'acl 2000 inbound', hint: 'Usa acl 2000 inbound', outputText: '' },
            { instruction: 'Sai do VTY.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: ACL Avançada e Portas TCP',
          theoryContent: 'As ACLs Avançadas (3000-3999) podem filtrar IP Origem, Destino, Protocolo e Portas de Camada 4.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria uma ACL Avançada 3000.', expectedCommand: 'acl 3000', hint: 'Usa acl 3000', outputText: '[Huawei-acl-adv-3000]' },
            { instruction: 'Regra 5: Bloqueia o ping (ICMP) originado do PC 10.0.0.5 para o servidor 20.0.0.1.', expectedCommand: 'rule 5 deny icmp source 10.0.0.5 0 destination 20.0.0.1 0', hint: 'Usa rule 5 deny icmp source <ip> 0 destination <ip> 0', outputText: '' },
            { instruction: 'Regra 10: Permite tráfego Web (TCP porta eq 80) da rede de vendas 10.0.0.0/24 para o servidor web 20.0.0.1.', expectedCommand: 'rule 10 permit tcp source 10.0.0.0 0.0.0.255 destination 20.0.0.1 0 destination-port eq 80', hint: 'Usa rule 10 permit tcp source ... destination ... destination-port eq 80', outputText: '' },
            { instruction: 'Regra 15: Nega qualquer outro tráfego para a rede de servidores 20.0.0.0/24.', expectedCommand: 'rule 15 deny ip source any destination 20.0.0.0 0.0.0.255', hint: 'Usa rule 15 deny ip source any destination 20.0.0.0 0.0.0.255', outputText: '' },
            { instruction: 'Regra 20: Permite tudo o resto. (Ocultamente, há um implicit deny-all em firewalls, mas em Huawei depende da aplicação. Boa prática colocar).', expectedCommand: 'rule 20 permit ip source any destination any', hint: 'Usa rule 20 permit ip source any destination any', outputText: '' },
            { instruction: 'Sai e visualiza a ACL.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Mostra a ACL.', expectedCommand: 'display acl 3000', hint: 'Usa display acl 3000', outputText: 'Advanced ACL 3000, 4 rules...' }
          ]
        }
      ],
      quizzes: [
        q('Qual a principal diferença entre uma ACL Básica (Basic ACL) e uma ACL Avançada (Advanced ACL) na Huawei?', 'ACL Básica só avalia o IP de origem, a ACL Avançada avalia Origem, Destino, Protocolo IP e Portas L4.', 'A ACL Avançada usa nomes e a Básica só números.', 'A ACL Avançada não pode ser aplicada em interfaces de Routing.', 'A ACL Básica bloqueia todos os protocolos, a Avançada só TCP.'),
        q('Na numeração Huawei, qual o intervalo das ACLs Básicas?', '2000 a 2999', '1 a 99', '3000 a 3999', '4000 a 4999'),
        q('Nas ACLs, uma regra "rule 5 permit ip source 10.1.1.0 0.0.0.255" usa que tipo de máscara?', 'Wildcard Mask (Os 0 indicam que os bits correspondentes no IP têm de coincidir estritamente, os 1 ignoram-se).', 'Subnet Mask', 'Maskara Híbrida', 'Máscara de Comprimento Variável (VLSM)'),
        q('O que indica a regra "rule 10 permit source 192.168.1.10 0"?', 'Esta regra avalia o IP singular (host) 192.168.1.10. O "0" equivale a "0.0.0.0", ou seja, todos os 32 bits têm de corresponder.', 'Permite a rede local terminada em zero.', 'Esta regra não é válida, as Wildcards não aceitam um único zero.', 'Bloqueia temporariamente o IP.'),
        q('Qual é a boa prática ao configurar o intervalo entre regras ACL (step)?', 'Usar múltiplos de 5 ou 10 para as regras (5, 10, 15) de forma a poder inserir novas regras no meio facilmente no futuro.', 'Usar numeração contínua 1, 2, 3, 4 e depois apagar e refazer tudo.', 'Começar sempre do 100.', 'Deixar que o sistema gere um UUID.'),
        q('Quando aplicas a ACL "traffic-filter inbound acl 3000" numa interface GigabitEthernet, o que acontece aos pacotes do sentido OUTBOUND dessa mesma interface?', 'Nada. A ACL está apenas configurada no sentido inbound (entrada), pacotes a sair não são verificados por ela.', 'São avaliados pela mesma ACL.', 'São bloqueados por segurança.', 'O sistema dá erro de sobreposição de tráfego.'),
        q('A regra explícita final "rule 100 permit ip source any destination any" garante:', 'Que os pacotes que não dão match com regras de deny anteriores sejam permitidos (evita o Deny Implícito final que certas configurações tomam).', 'Que o router ignore toda a ACL.', 'Que os pacotes corrompidos sejam bloqueados.', 'Que a ACL seja gravada na flash.'),
        q('Na filtragem de portas TCP (Layer 4) de uma Advanced ACL, como bloqueias especificamente o porto web?', 'deny tcp source any destination-port eq 80', 'deny http 80', 'block port 80', 'drop tcp port 80'),
        q('Numa ACL, o parâmetro "source any" é matematicamente equivalente a que definição de endereço IP + Wildcard?', '0.0.0.0 255.255.255.255', '255.255.255.255 0.0.0.0', '192.168.0.0 0.0.255.255', '0.0.0.0 0.0.0.0'),
        q('Qual destas ações num switch NÃO pode usar ACLs?', 'Encriptar a password da consola local do Switch.', 'Aplicar regras de Quality of Service (QoS) identificando tráfego de VOIP.', 'Fazer NAT Outbound num Router.', 'Filtrar tráfego Inbound e Outbound em interfaces e vty.')
      ]
    },
    {
      title: 'NAT (Network Address Translation)',
      description: 'Como ligar redes LAN à Internet convertendo endereços Privados em Públicos.',
      labs: [
        {
          title: 'Laboratório Iniciante: NAT Estático (1 para 1)',
          theoryContent: 'O NAT Estático (Static NAT) mapeia um endereço IP Privado para um IP Público específico fixo.',
          xpReward: 50,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface WAN (GigabitEthernet0/0/2).', expectedCommand: 'interface GigabitEthernet0/0/2', hint: 'Usa interface GigabitEthernet0/0/2', outputText: '[Huawei-GigabitEthernet0/0/2]' },
            { instruction: 'Configura o NAT estático global mapeando o PC interno 192.168.1.10 para o IP público 200.1.1.10.', expectedCommand: 'nat static global 200.1.1.10 inside 192.168.1.10', hint: 'Usa nat static global <ip_pub> inside <ip_priv>', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Mostra o resumo do mapeamento NAT estático.', expectedCommand: 'display nat static', hint: 'Usa display nat static', outputText: 'Static Nat Information:\n  Interface  : GigabitEthernet0/0/2\n    Global IP/Port     : 200.1.1.10/---- \n    Inside IP/Port     : 192.168.1.10/----\n    Protocol : 255' }
          ]
        },
        {
          title: 'Laboratório Médio: Dynamic NAT e NAT Outbound (NAPT/PAT)',
          theoryContent: 'NAPT (Network Address Port Translation) permite mapear centenas de PCs privados num único ou num grupo de IPs públicos. Mas primeiro, vejamos o NAT com grupo de endereços (PAT).',
          xpReward: 100,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Cria um Address Group NAT (ID 1) com um conjunto de IPs públicos de 200.1.1.20 a 200.1.1.25.', expectedCommand: 'nat address-group 1 200.1.1.20 200.1.1.25', hint: 'Usa nat address-group 1 <ip_inicio> <ip_fim>', outputText: '' },
            { instruction: 'Cria uma ACL Básica 2000 que inclua o tráfego que permites fazer NAT.', expectedCommand: 'acl 2000', hint: 'Usa acl 2000', outputText: '[Huawei-acl-basic-2000]' },
            { instruction: 'Permite a tua rede privada 10.0.0.0/24.', expectedCommand: 'rule 5 permit source 10.0.0.0 0.0.0.255', hint: 'Usa rule 5 permit source 10.0.0.0 0.0.0.255', outputText: '' },
            { instruction: 'Sai da ACL.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Entra na Interface WAN G0/0/2.', expectedCommand: 'interface GigabitEthernet0/0/2', hint: 'Acede à interface', outputText: '[Huawei-GigabitEthernet0/0/2]' },
            { instruction: 'Aplica a tradução dinâmica (NAPT/PAT) na interface de saída, combinando a ACL 2000 com o Group 1.', expectedCommand: 'nat outbound 2000 address-group 1', hint: 'Usa nat outbound 2000 address-group 1', outputText: '' },
            { instruction: 'Verifica a tabela da sessão NAT.', expectedCommand: 'display nat session all', hint: 'Usa display nat session all', outputText: 'NAT Session Table Information:\n...' }
          ]
        },
        {
          title: 'Laboratório Médio-Avançado: Easy IP e NAT Server (Port Forwarding)',
          theoryContent: 'O Easy IP usa diretamente o IP público atribuído à própria interface WAN. O NAT Server expõe um serviço interno à internet.',
          xpReward: 150,
          type: 'VRP',
          steps: [
            { instruction: 'Entra no system-view.', expectedCommand: 'system-view', hint: 'Usa system-view', outputText: '[Huawei]' },
            { instruction: 'Acede à interface WAN G0/0/2, que tem um IP de DHCP Dinâmico ou Estático do ISP.', expectedCommand: 'interface GigabitEthernet0/0/2', hint: 'Acede à interface', outputText: '[Huawei-GigabitEthernet0/0/2]' },
            { instruction: 'Anula o NAPT anterior feito com grupo.', expectedCommand: 'undo nat outbound 2000 address-group 1', hint: 'Usa undo nat outbound', outputText: '' },
            { instruction: 'Aplica o Easy IP. O Router usará o IP desta própria interface G0/0/2 para fazer o NAT dos pacotes da ACL 2000.', expectedCommand: 'nat outbound 2000', hint: 'Usa nat outbound 2000', outputText: '' },
            { instruction: 'Agora, vamos fazer Port Forwarding (NAT Server). Queremos expor o nosso servidor Web interno (10.0.0.100, porta 80).', expectedCommand: 'nat server protocol tcp global current-interface 80 inside 10.0.0.100 80', hint: 'Usa nat server protocol tcp global current-interface 80 inside 10.0.0.100 80', outputText: '' },
            { instruction: 'Sai da interface.', expectedCommand: 'quit', hint: 'Usa quit', outputText: '[Huawei]' },
            { instruction: 'Mostra o resumo de configurações de NAT Server e Easy IP.', expectedCommand: 'display nat outbound', hint: 'Usa display nat outbound', outputText: 'NAT Outbound Information:\n Interface : GigabitEthernet0/0/2\n ACL       : 2000\n Address-group/IP/Interface : 200.1.1.1 (Easy IP)' },
            { instruction: 'Mostra os NAT Servers.', expectedCommand: 'display nat server', hint: 'Usa display nat server', outputText: 'Nat Server Information:\n  Interface  : GigabitEthernet0/0/2\n    Global IP/Port     : current-interface/80(www)\n    Inside IP/Port     : 10.0.0.100/80(www)\n    Protocol : 6(tcp)' }
          ]
        }
      ],
      quizzes: [
        q('O IPv4 esgotou os endereços públicos. Que tecnologia é usada num Router Edge para traduzir o tráfego da LAN privada de forma que muitos computadores partilhem um único IP público usando portas lógicas?', 'NAPT (Network Address Port Translation) / PAT', 'NAT Estático (Static NAT)', 'Destination NAT (DNAT)', 'Proxy Server Local'),
        q('Numa rede corporativa, a tua empresa tem 5 IPs públicos fixos (Address-Group) e 200 computadores na rede privada. Qual destas abordagens de NAT é mais indicada?', 'Dynamic NAT com NAPT (NAT Outbound com o group-id correspondente e sobreposição de portas).', 'NAT Estático de 1 para 1 (Cada computador necessita de um IP público - impossível).', 'Easy IP usando a interface local Ethernet.', 'OSPF Default Route Advertising.'),
        q('Como configuras o famoso cenário caseiro "Easy IP" na interface de saída WAN num Router Huawei?', 'nat outbound <acl-id>', 'nat dynamic <acl-id>', 'ip nat outside', 'nat server easy-ip'),
        q('Qual é a finalidade principal do Port Forwarding (NAT Server) como `nat server protocol tcp global... inside...`?', 'Permitir que pedidos iniciados a partir do EXTERIOR (Internet) atinjam um servidor Web ou aplicação que está numa rede PRIVADA INTERNA (LAN).', 'Bloquear hackers e scans de porta na Firewall.', 'Esconder o endereço do nosso servidor.', 'Acelerar o download de sites no servidor local.'),
        q('O comando `nat static global 200.1.1.10 inside 192.168.1.10` tem por inconveniente o seguinte facto:', 'Consome integralmente e de forma fixa o IP Público 200.1.1.10 apenas para o PC 192.168.1.10, desperdiçando IPs.', 'Provoca falhas na máscara de sub-rede do OSPF.', 'É mais lento que o PAT no processamento de hardware.', 'Desliga a interface WAN automaticamente.'),
        q('No VRP, de onde provém a lista de endereços locais/privados (Origem) que recebem a tradução (NAT) no comando NAT Outbound?', 'A lista é definida por uma Access Control List (ACL) que está associada no comando (ex: acl 2000).', 'É assumido que toda a sub-rede ligada à interface G0/0/0 sofre NAT.', 'O utilizador especifica via prompt cada vez que dá boot.', 'Da tabela ARP global.'),
        q('Se pretendes aplicar NAT Server, a que interface aplicas preferencialmente a regra?', 'À interface externa (WAN) que liga ao router do ISP / Internet.', 'A uma interface interna de rede privada (G0/0/1).', 'A uma Loopback apenas.', 'Ao Trunk de L2 ligado ao Datacenter.'),
        q('O que regista uma tabela de sessões NAT dinâmicas de NAPT (NAT Table / Translation Table)?', 'Mapeamentos de IP_Privado:Porto_Origem_Local para IP_Público:Porto_Exterior gerados em tempo real.', 'Apenas Mapeamentos IP_Privado para IP_Público, sem registar as portas.', 'Todos os frames em Buffer pendentes de ACK TCP.', 'Estatísticas de falhas no envio (Drop rate).'),
        q('Qual é a limitação teórica superior aproximada de conexões simultâneas de IP Privado que podes mapear por CADA endereço IP Público no NAPT TCP?', '~64.000 conexões de porta (por IP Público e Protocolo).', '~254 conexões.', '~4 mil milhões de conexões.', 'Apenas 1.'),
        q('Se uma máquina ligada a um Router com NAT quiser aceder a um servidor HTTP alojado nela mesma na LAN a partir do seu IP público de fora, este processo de dupla direção de NAT e roteamento especial em loops é vulgarmente designado por:', 'NAT Hairpinning / Loopback NAT', 'SuperNATting', 'Static Reverse Pathing', 'IP Spoofing')
      ]
    }
  ]
}
