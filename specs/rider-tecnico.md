# Rider Técnico e Hospitality — MC Hariel

> Arquivo de especificação para uso em sistemas de gestão de shows,
> formulários de produção, e-mails de contrato e automações de backstage.

---

## 1. Equipamento de Som (PA)

```yaml
pa_system:
  tipo: "Alta potência"
  caracteristica: "Alinhado e preparado para graves profundos"
  genero_alvo: ["funk", "rap"]
  observacao: "O artista roda com equipe de som e DJ próprios"

backline_exigido_pela_casa:
  - "Sistema PA principal"
  - "Canais de áudio conforme mapa de palco"
  - "Retornos de palco"
```

---

## 2. Microfone

```yaml
microfone:
  tipo: "Sem fio de alta performance"
  marcas_aceitas: ["Sennheiser", "Shure"]
  mobilidade: true
  observacao: "Necessário para mobilidade total no palco"
```

---

## 3. Palco e Iluminação

```yaml
palco:
  dimensoes: "Adequadas para show de grande porte (verificar com produção)"
  painel_led: true
  uso_led: "Projeção de conteúdo visual durante o show"

iluminacao:
  tipo: "Moving heads"
  programacao: "Cenas programadas para acompanhar batidas"
  responsavel: "Iluminador da casa deve receber set list e timing antes do show"
```

---

## 4. Equipe do Artista

```yaml
equipe_propria:
  dj: true
  equipe_som: true
  necessidade_da_casa: ["backline", "canais de áudio do mapa de palco"]
  credenciamento: "Obrigatório — lista fornecida pela produção do artista"
```

---

## 5. Hospitality — Alimentação

```yaml
alimentacao:
  frutas_frescas:
    - "Banana"
    - "Maçã"
    - "Uva"
    - "Melancia"
  outros:
    - "Sanduíches naturais"
    - "Tábua de frios"
    - "Barra de cereais"
    - "Chocolates"
```

---

## 6. Hospitality — Bebidas

```yaml
bebidas:
  agua_mineral:
    - "Com gás"
    - "Sem gás"
  outros:
    - "Água de coco"
    - "Red Bull (energético)"
    - "Gatorade (isotônico)"
    - "Sucos naturais"
  para_equipe:
    - "Cerveja"
    - "Whisky"
```

---

## 7. Itens de Higiene e Camarim

```yaml
higiene_camarim:
  itens:
    - "Toalhas de banho limpas"
    - "Espelho de corpo inteiro"
    - "Copos descartáveis"
    - "Gelo"
  seguranca:
    acesso: "Restrito"
    credenciamento: true
    seguranças: "Obrigatório na porta do camarim"
    motivo: "Garantir privacidade do artista e produtores"
```

---

## 8. Checklist de Produção

- [ ] Mapa de palco recebido e validado
- [ ] PA configurado para graves profundos
- [ ] Microfone sem fio testado (Sennheiser ou Shure)
- [ ] Painel de LED instalado e testado
- [ ] Moving heads com cenas programadas
- [ ] Lista de credenciamento recebida
- [ ] Camarim com acesso restrito
- [ ] Alimentação e bebidas no camarim 2h antes do show
- [ ] Gelo e copos disponíveis
- [ ] DJ e equipe de som do artista integrados ao PA
