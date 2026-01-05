const LIST = [
  {
    id: 1,
    nome: "Mestre Yoda",
    avatar: "images/yoda.png",
  },
  {
    id: 2,
    nome: "Luke Skywalker",
    avatar: "images/luke.png",
  },
  {
    id: 3,
    nome: "Princesa Leia",
    avatar: "images/leia.png",
  },
  {
    id: 4,
    nome: "Han Solo",
    avatar: "images/hansolo.png",
  },
  {
    id: 5,
    nome: "Darth Vader",
    avatar: "images/vader.png",
  },
  {
    id: 6,
    nome: "Chewbacca",
    avatar: "images/chewbacca.png",
  },
  {
    id: 7,
    nome: "R2D2",
    avatar: "images/r2d2.png",
  },
  {
    id: 8,
    nome: "C3PO",
    avatar: "images/c3po.png",
  },
];

const App = new Vue({
  el: "#app",
  data: {
    title: "Star Wars Lego",
    userName: "Fernando",
    characters: LIST,
    searchName: "",
  },
  methods: {
    like(username) {
      alert(`O personagem ${username} recebeu um like!`);
    },
    remove(id) {
      const list = this.characters

      const result = list.filter (item => {
        return item.id !== id //retorna todos os itens menos o que tem o id igual ao que foi passado
      }
      )
      this.characters = result //atualiza a lista de personagens com o resultado do filtro
    },
    search() {
      if (this.searchName === "") { //campo de busca vazio
        alert("O campo de busca é obrigatório!");
        return; // interrompe a execução do método
      } else { //campo de busca preenchido
        const list = (this.characters = LIST);

        const result = list.filter((item) => {
          return item.nome === this.searchName; //retorna apenas os itens que tem o nome igual ao que foi passado
        });

        if (result.length === 0) { //nenhum personagem encontrado
          alert(`Nenhum personagem encontrado com o nome ${this.searchName}`);
          return;
        } else {
          this.characters = result;
        }
      }
    },
  },
});
