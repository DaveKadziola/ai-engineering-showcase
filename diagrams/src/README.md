# Diagram sources

The PNG files in `diagrams/` are rendered from these Mermaid sources with
[mermaid-cli](https://github.com/mermaid-js/mermaid-cli):

```sh
npx -p @mermaid-js/mermaid-cli mmdc -c mermaid-config.json -i agent-workflow.mmd -o ../agent-workflow.png -s 2 -b white
```

`platform-map.png` is a screenshot of the interactive map in `map/index.html`.
