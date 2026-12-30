# Rep-Tiles

Solids that tile themselves. Interactive 3D visualizations by [Florian Geissler](https://floriangeissler.github.io), based on the paper [*Rep-Tiles*](https://arxiv.org/abs/2412.19986) by Ryan Blair, Patricia Cahn, Alexandra Kjuchukova and Hannah Schwartz.

**[Open the visualization](https://floriangeissler.github.io/rep-tiles/)**

![The four tiles, and eight copies of each forming a cube](preview.png)

## The tiles

| Tile | Unit cubes | Holes | Copies in the self-tiling | Print file |
|---|---|---|---|---|
| Jigsaw | 64,000 | 0 | 512,000 | [jigsaw.stl](print/jigsaw.stl) |
| Three pegs | 27 | 0 | 216 | [three-pegs.stl](print/three-pegs.stl) |
| One arch | 27 | 1 | 216 | [one-arch.stl](print/one-arch.stl) |
| Two arches | 64 | 2 | 512 | [two-arches.stl](print/two-arches.stl) |

Eight rotated copies of each tile, none mirrored, fill a cube. Each tile is made of unit cubes, so replacing every unit cube with that cube of eight splits an enlarged tile into small copies of itself.

## How the tiles are built

Start with one corner eighth of a large cube. Eight rotated copies of it fill the cube. A *cube swap* removes a unit cube from the corner and adds one of its rotated positions instead, so the copies still fill the cube.

## 3D printing

Print eight copies of a tile's STL file. Together they make an 80 mm cube. Every face is pulled in by 0.15 mm so that the pieces fit. Turn supports on in your slicer. If you scale the pieces there, the gap scales too.

**Two arches cannot be assembled into its cube.** The finished cube is locked, so no sliding motion puts it together.

For the other three:

1. Make two pairs and push them together. This is the bottom layer.
2. Make the top layer the same way.
3. Lower the top layer onto the bottom layer.

On the website, choose **8 tiles** and switch on **Pull apart** to see where each copy sits.

## License

MIT. See [LICENSE](LICENSE).
