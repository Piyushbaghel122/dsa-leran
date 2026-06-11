function implementationADJMat() {
  let vertices = 5;

  let adjMat = Array.from(
    { length: vertices },
    () => Array(vertices).fill(0)
  );

  buildMat(0, 1);
  buildMat(1, 2);
  buildMat(1, 3);
  buildMat(0, 3);

  console.log(adjMat);

  function buildMat(u, v, isDirected = false) {
    if (isDirected) {
      adjMat[u][v] = 1;
    } else {
      adjMat[u][v] = 1;
      adjMat[v][u] = 1;
    }
  }
}

implementationADJMat();