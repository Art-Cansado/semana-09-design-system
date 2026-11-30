import { useState } from 'react'
import Frame from './components/Frame/Frame'
import Button from './components/Button/Button'
import Badge from './components/Badge/Badge'
import Input from './components/Input/Input'
import Alert from './components/Alert/Alert'
import Card from './components/Card/Card'

export default function App() {
  const [nome, setNome] = useState('')
  const [salvo, setSalvo] = useState(false)
  const [tentou, setTentou] = useState(false)
  const erro = tentou && !nome.trim() ? 'Informe um nome para salvar o exemplo.' : ''

  function salvar(event) {
    event.preventDefault()
    setTentou(true)
    setSalvo(Boolean(nome.trim()))
  }

  function limpar() {
    setNome('')
    setTentou(false)
    setSalvo(false)
  }

  return (
    <Frame semana="09" titulo="Uma linguagem visual. Muitas possibilidades." descricao="Uma biblioteca de componentes reutilizáveis com variações por props. Explore botões, etiquetas, campos e mensagens em uma interface consistente.">
      <div className="mb-8 flex flex-wrap gap-2"><Badge>Tailwind CSS</Badge><Badge variant="neutral">Design system</Badge><Badge variant="success">Componentes reutilizáveis</Badge></div>
      <div className="grid gap-5 md:grid-cols-2">
        <Card numero="01" titulo="Botões" descricao="A mesma estrutura, diferentes intenções.">
          <div className="flex flex-wrap gap-3"><Button onClick={() => { setSalvo(false); setTentou(false); document.getElementById('nome-demo').focus() }}>Preencher exemplo</Button><Button variant="secondary" onClick={limpar}>Limpar</Button><Button variant="danger" onClick={limpar}>Descartar</Button><Button disabled>Indisponível</Button></div>
        </Card>
        <Card numero="02" titulo="Etiquetas" descricao="Identifique estados com texto e cor, sem depender apenas da cor.">
          <div className="flex flex-wrap gap-2"><Badge>Em destaque</Badge><Badge variant="success">Concluído</Badge><Badge variant="warning">Pendente</Badge><Badge variant="neutral">Rascunho</Badge></div>
        </Card>
        <Card numero="03" titulo="Campos de entrada" descricao="Labels, ajuda e mensagens de validação em um único componente.">
          <form noValidate onSubmit={salvar} className="space-y-4"><Input id="nome-demo" label="Seu nome" placeholder="Como podemos te chamar?" value={nome} onChange={(event) => { setNome(event.target.value); setSalvo(false) }} error={erro} hint="Este exemplo funciona apenas nesta página." /><Button type="submit">Salvar exemplo</Button>{salvo && <Alert>Exemplo salvo, {nome.trim()}.</Alert>}</form>
        </Card>
        <Card numero="04" titulo="Alertas" descricao="As variantes success, error e warning são selecionadas por props.">
          <div className="space-y-3"><Alert variant="success" titulo="Tudo certo">Seus dados foram validados.</Alert><Alert variant="error" titulo="Atenção ao preenchimento">Revise os campos indicados.</Alert><Alert variant="warning" titulo="Antes de continuar">Confira as informações do formulário.</Alert></div>
        </Card>
      </div>
    </Frame>
  )
}
