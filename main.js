function Numero(n) {
  
    if (n < 10) {
      return "1 cifra";
    } else if (n < 100) {
      return "2 cifre";
    } else if (n > 1000) {
      return "3 cifre";
    } else if (n > 10000) {
       return "4 cifre";
    } else {
      console.log("Numero Troppo Grande");
    }
  }


console.log(Numero(n))