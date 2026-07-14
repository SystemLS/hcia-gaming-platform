# Base de Conhecimento — HCIA-Datacom (H12-811)

> Documento de referência estruturado para alimentar o sistema de laboratórios simulados.
> Nota de fiabilidade: os pesos percentuais por domínio abaixo baseiam-se em fontes de preparação de terceiros para a versão V2.0 (lançada em março de 2026) e não foram confirmados directamente no blueprint oficial da Huawei. Antes de fixar os pesos no sistema como definitivos, confirma no exam outline oficial em Huawei Talent/Huawei Certification.

---

## 1. Estrutura do Exame

| Item | Detalhe |
|---|---|
| Código | H12-811 |
| Certificação | Huawei Certified ICT Associate — Datacom |
| Duração | 90 minutos |
| Formato | Escolha única, escolha múltipla, verdadeiro/falso, resposta curta, drag-and-drop |
| Pontuação | 600/1000 para aprovação |
| Validade | 3 anos |
| Pré-requisito | Nenhum |

---

## 2. Domínios do Currículo

1. Fundamentos de Rede (Network Fundamentals)
2. Tecnologia Ethernet (Ethernet Technology) — peso elevado
3. Tecnologia IP (IP Technology) — peso mais elevado
4. Tecnologia WAN básica
5. Segurança de Rede básica (ACL, AAA)
6. Tecnologias de Serviços de Rede (DHCP, DNS, FTP/Telnet/SSH)
7. WLAN básico
8. IPv6 básico
9. Automatização e Programabilidade (SDN, NETCONF — visão geral, nível conceptual)
10. Operação e Manutenção básica de dispositivos VRP

---

## 3. Domínio: Fundamentos de Rede

### Conceitos-chave
- Modelo OSI (7 camadas) vs modelo TCP/IP (4 camadas)
- Encapsulamento e desencapsulamento de dados
- Unicast, multicast, broadcast
- Dispositivos de rede: hub, switch, router, AP, firewall
- Topologias: estrela, anel, malha, barramento
- LAN vs WAN vs MAN

### Comandos VRP introdutórios
```
system-view                     # entra no modo de configuração global
sysname R1                      # define o nome do dispositivo
display current-configuration   # mostra a configuração activa
display interface brief         # resumo do estado das interfaces
save                            # grava a configuração
undo <comando>                  # reverte/remove uma configuração
quit / return                   # sai do modo actual / volta ao user-view
```

### Erros comuns a antecipar no simulador
- Confundir `user-view` com `system-view` (tentar configurar sem entrar em `system-view` primeiro).
- Esquecer `quit` antes de mudar de contexto de interface para outro.
- Não gravar a configuração com `save` antes de reiniciar o dispositivo.

### Dicas-modelo (para o motor de hints)
- Nível 1: "Confirma em que modo estás — este comando só existe no modo de configuração global."
- Nível 2: "O comando que precisas começa por `sys...`"
- Nível 3: "Experimenta `system-view`"
- Nível 4: "Escreve `system-view` e pressiona Enter para entrar no modo de configuração global."

---

## 4. Domínio: Tecnologia Ethernet

### Conceitos-chave
- Domínio de colisão vs domínio de broadcast
- VLAN (802.1Q), tagged vs untagged
- Modos de interface: access, trunk, hybrid
- STP, RSTP, MSTP — prevenção de loops
- Agregação de links (Eth-Trunk / LACP)
- VLAN nativa (native VLAN)

### Comandos VRP
```
vlan 10                                   # cria a VLAN 10
vlan batch 10 20 30                       # cria várias VLANs de uma vez
interface GigabitEthernet0/0/1
 port link-type access                    # define a interface como access
 port default vlan 10                     # associa a VLAN 10 à interface access
 port link-type trunk                     # define a interface como trunk
 port trunk allow-pass vlan 10 20 30       # permite VLANs no trunk
 port trunk pvid vlan 1                   # define a VLAN nativa do trunk
display vlan                              # mostra as VLANs configuradas
stp mode rstp                             # define o modo STP
stp priority 4096                         # define prioridade do switch na eleição de raiz
interface Eth-Trunk1
 trunkport GigabitEthernet0/0/1 to 0/0/2  # adiciona portas ao Eth-Trunk
```

### Erros comuns a antecipar
- Esquecer `port link-type access` antes de `port default vlan`.
- Tentar colocar uma VLAN no trunk sem antes criar a VLAN globalmente (`vlan X`).
- Confundir `port trunk allow-pass vlan` (permite passagem) com `port trunk pvid vlan` (define a nativa).
- Loop de rede não resolvido por falta de STP activo entre switches redundantes.

### Cenários de laboratório sugeridos
1. Configuração básica de VLAN com duas interfaces access na mesma VLAN.
2. Configuração de trunk entre dois switches com múltiplas VLANs.
3. Eleição de raiz STP manual via prioridade.
4. Criação de Eth-Trunk com LACP entre dois switches.

---

## 5. Domínio: Tecnologia IP (maior peso no exame)

### Conceitos-chave
- Endereçamento IPv4, classes, máscaras, sub-redes (VLSM)
- ARP e o processo de resolução de endereços
- Rotas estáticas vs dinâmicas
- OSPF: áreas, DR/BDR, tipos de rede, métricas (custo)
- Rotas por defeito (default route)
- Tabela de roteamento — processo de decisão de encaminhamento

### Comandos VRP
```
interface GigabitEthernet0/0/0
 ip address 192.168.1.1 24                     # configura IP e máscara /24
ip route-static 0.0.0.0 0.0.0.0 192.168.1.254   # rota estática por defeito
ip route-static 10.0.0.0 24 192.168.1.2         # rota estática específica
display ip routing-table                        # mostra a tabela de roteamento
ospf 1                                           # activa processo OSPF com ID 1
 area 0
  network 192.168.1.0 0.0.0.255                  # anuncia a rede na área 0 (wildcard mask)
display ospf peer                                # mostra vizinhos OSPF
display ospf lsdb                                # mostra a base de dados de estado de ligação
```

### Erros comuns a antecipar
- Usar máscara normal em vez de wildcard mask no comando `network` do OSPF.
- Esquecer de colocar ambos os routers na mesma área OSPF.
- Erro de cálculo de sub-rede (endereço de rede/broadcast incorrectos) — o simulador deve validar aritmeticamente.
- Rota estática com next-hop inacessível (fora da sub-rede da interface).

### Cenários de laboratório sugeridos
1. Cálculo e atribuição de sub-redes VLSM para um cenário com 4 filiais.
2. Rota estática simples entre 2 routers.
3. Rota estática por defeito para acesso à Internet simulada.
4. OSPF de área única com 3 routers, verificação de vizinhança e tabela de rotas.
5. Troubleshooting: rede anunciada com wildcard mask errada — o aluno deve identificar e corrigir.

---

## 6. Domínio: WAN Básica

### Conceitos-chave
- PPP (Point-to-Point Protocol) e autenticação PAP/CHAP
- HDLC
- Conceito de encapsulamento serial
- Conceito de MPLS (nível introdutório, apenas visão geral para HCIA)

### Comandos VRP
```
interface Serial1/0/0
 link-protocol ppp                    # define encapsulamento PPP
 ppp authentication-mode chap         # activa autenticação CHAP
aaa
 local-user user1 password cipher Huawei@123
```

### Erros comuns
- Mismatch de protocolo de link entre as duas pontas do link serial.
- Configuração de CHAP com utilizadores/senhas não coincidentes entre routers.

---

## 7. Domínio: Segurança de Rede Básica

### Conceitos-chave
- ACL básica (2000-2999) vs ACL avançada (3000-3999)
- Direcção de aplicação da ACL (inbound/outbound)
- AAA: Autenticação, Autorização, Registo (Accounting)
- NAT: estático, dinâmico, NAPT (PAT)

### Comandos VRP
```
acl 2000
 rule 5 permit source 192.168.1.0 0.0.0.255
acl 3000
 rule 5 permit tcp source 192.168.1.0 0.0.0.255 destination-port eq 80

interface GigabitEthernet0/0/1
 traffic-filter inbound acl 3000

nat address-group 1 200.1.1.1 200.1.1.10
interface GigabitEthernet0/0/0
 nat outbound 2000 address-group 1
```

### Erros comuns
- Esquecer a ordem das regras da ACL (a primeira regra correspondente aplica-se — "first match").
- Aplicar a ACL na interface errada ou na direcção errada.
- Esquecer a regra implícita `deny` no final de uma ACL (tudo o que não é permitido é negado).
- Configurar NAT sem associar correctamente o `address-group` à interface de saída.

---

## 8. Domínio: Serviços de Rede

### Conceitos-chave
- DHCP: processo DORA (Discover, Offer, Request, Ack)
- DHCP Relay
- DNS: resolução de nomes, tipos de registo básicos
- Acesso remoto: Telnet vs SSH (diferenças de segurança)
- FTP básico

### Comandos VRP
```
dhcp enable
ip pool pool1
 network 192.168.1.0 mask 255.255.255.0
 gateway-list 192.168.1.1
 dns-list 8.8.8.8
interface GigabitEthernet0/0/0
 dhcp select global

stelnet server enable
ssh user admin authentication-type password
ssh user admin service-type stelnet
```

### Erros comuns
- Esquecer `dhcp enable` global antes de configurar o pool.
- Não activar `dhcp select global` (ou interface) na interface do cliente.
- Confundir SSH (seguro) com Telnet (texto simples) num cenário onde a segurança é requisito do laboratório.

---

## 9. Domínio: WLAN Básico

### Conceitos-chave
- Componentes: AP, AC (Access Controller), CAPWAP
- SSID, modos de segurança (WEP, WPA, WPA2)
- Conceito de roaming básico

### Nível de profundidade para HCIA
Este domínio é tratado a nível conceptual — não é esperado configuração CLI profunda de AC/AP para o exame associado. Os laboratórios simulados devem focar-se em perguntas de identificação de componentes e fluxo CAPWAP, não em CLI extensa.

---

## 10. Domínio: IPv6 Básico

### Conceitos-chave
- Representação e abreviação de endereços IPv6
- Tipos de endereço: unicast global, link-local, multicast
- SLAAC vs DHCPv6
- Diferenças-chave face ao IPv4 (sem broadcast, uso de multicast/ND)

### Comandos VRP
```
ipv6
interface GigabitEthernet0/0/0
 ipv6 enable
 ipv6 address 2001:db8:1::1/64
display ipv6 interface brief
```

### Erros comuns
- Esquecer o comando global `ipv6` antes de activar em interfaces.
- Confundir prefixo (`/64`) com máscara IPv4.

---

## 11. Domínio: Automatização e Programabilidade (visão geral)

### Conceitos-chave (nível conceptual, não prático no exame associado)
- SDN: separação entre plano de controlo e plano de dados
- NETCONF/YANG — visão geral
- Controladores como o Huawei iMaster NCE (apenas nome/conceito)

Estes tópicos devem ser tratados no simulador como **quizzes conceptuais**, não como laboratórios de terminal, dado que não envolvem CLI directa neste nível de certificação.

---

## 12. Domínio: Operação e Manutenção VRP

### Comandos essenciais
```
display version                  # versão do software/hardware
display device                   # inventário de placas/módulos
ping 192.168.1.1                 # teste de conectividade
tracert 192.168.1.1               # rastreio de caminho
display logbuffer                 # registo de eventos do sistema
reset saved-configuration          # apaga configuração gravada (usar com cautela)
reboot                             # reinicia o dispositivo
```

### Boas práticas a reforçar nos laboratórios
- Sempre confirmar com `display current-configuration` antes de gravar.
- Nunca usar `reset saved-configuration` sem confirmação explícita — no simulador, este comando deve gerar um prompt de confirmação pedagógico ("tens a certeza? isto apaga a configuração gravada").

---

## 13. Matriz de Progressão Sugerida para os Laboratórios

| Nível | Domínios | Nº de laboratórios sugeridos |
|---|---|---|
| Iniciante | Fundamentos de Rede, VRP básico | 3-4 |
| Iniciante-Intermédio | Ethernet (VLAN, trunk) | 4-5 |
| Intermédio | IP Technology (sub-redes, rotas estáticas, OSPF) | 6-8 |
| Intermédio | Segurança básica (ACL, NAT) | 3-4 |
| Intermédio-Avançado | Serviços de rede (DHCP, SSH) | 3 |
| Avançado | IPv6, WAN, cenários integrados multi-domínio | 4-5 |

Cenários integrados finais devem combinar VLAN + OSPF + ACL + NAT num único topologia com 3-4 dispositivos, simulando o estilo de "cenário completo" mais próximo do exame real.

---

## 14. Notas de Manutenção deste Documento

- Este ficheiro deve ser revisto sempre que a Huawei actualizar a versão do exame (a versão V2.0 é de março de 2026; futuras versões podem alterar pesos e tópicos).
- Os pesos percentuais por domínio mencionados em fontes externas (ex.: IP Technology ~25%, Ethernet Technology ~20%) **não foram verificados na fonte oficial** — tratar como indicativos até confirmação directa no exam outline da Huawei.
- Todos os exemplos de comandos aqui usados baseiam-se em sintaxe VRP amplamente documentada e estável; ainda assim, antes de os marcar como "resposta correcta absoluta" num laboratório de produção, vale a pena validar contra a documentação oficial Huawei da versão de VRP em uso no teu eNSP/ambiente de simulação.
