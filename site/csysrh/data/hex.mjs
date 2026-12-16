// Dane: sześcian (1 bryła).

export const hex = {
  group: 'hex',
  title: 'Sześcian bazowy (hex)',
  description: 'Sześcian foremny o krawędzi λ wyśrodkowany w (0,0,0) w prawoskrętnym układzie współrzędnych CSysRH.',
  volumeSym: 'λ³',
  volumeCoeff: 1.0, // 1 * λ³
  fractionLabel: '24 / 24 λ³',
  totalAreaSym: '6·λ²',
  totalAreaCoeff: 6.0,
  areasSym: ['λ²', 'λ²', 'λ²', 'λ²', 'λ²', 'λ²'],
  colorHex: '#94a3b8',
  verticesSym: [
    [
      ['-λ/2', '-λ/2', '-λ/2'],
      ['-λ/2', '-λ/2', 'λ/2'],
      ['-λ/2', 'λ/2', '-λ/2'],
      ['-λ/2', 'λ/2', 'λ/2'],
      ['λ/2', '-λ/2', '-λ/2'],
      ['λ/2', '-λ/2', 'λ/2'],
      ['λ/2', 'λ/2', '-λ/2'],
      ['λ/2', 'λ/2', 'λ/2']
    ]
  ],
  verticesUnit: [
    [
      [-0.5, -0.5, -0.5],
      [-0.5, -0.5,  0.5],
      [-0.5,  0.5, -0.5],
      [-0.5,  0.5,  0.5],
      [ 0.5, -0.5, -0.5],
      [ 0.5, -0.5,  0.5],
      [ 0.5,  0.5, -0.5],
      [ 0.5,  0.5,  0.5]
    ]
  ],
  centersSym: [
    [0, 0, 0]
  ],
  centersUnit: [
    [0, 0, 0]
  ]
};
