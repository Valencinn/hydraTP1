
//si vas a usar el microfono y la camara pone detectAudio en true
const hydra = new Hydra({ detectAudio: false })

//que te diviertas!
osc(300, 0.05, 900)
    noise(3, 0.1, 0.5)
    voronoi(5, 0.5, 0.5)
    .kaleid(35)
    .color(-0.1, -0.4, -0.8234123455)
.out();
