// Dane: ośmiościan (1 bryła).

export const oct = {
  group: 'oct',
  title: 'Wpisany ośmiościan foremny (oct)',
  description: 'Ośmiościan foremny o 6 wierzchołkach w środkach ścian kostki (±λ/2 na osiach X, Y, Z). Stanowi 1/6 (4/24) objętości sześcianu.',
  volumeSym: 'λ³/6',
  volumeCoeff: 1 / 6,
  fractionLabel: '4 / 24 λ³',
  totalAreaSym: '√3·λ²',
  totalAreaCoeff: Math.sqrt(3),
  areasSym: [
    '√3·λ²/8', '√3·λ²/8',
    '√3·λ²/8', '√3·λ²/8',
    '√3·λ²/8', '√3·λ²/8',
    '√3·λ²/8', '√3·λ²/8'
  ],
  colorHex: '#fbbf24',
  verticesSym: [
    [
      ['-λ/2', 0, 0],
      [0, '-λ/2', 0],
      [0, 0, '-λ/2'],
      ['λ/2', 0, 0],
      [0, 'λ/2', 0],
      [0, 0, 'λ/2']
    ]
  ],
  verticesUnit: [
    [
      [-0.5, 0, 0],
      [0, -0.5, 0],
      [0, 0, -0.5],
      [0.5, 0, 0],
      [0, 0.5, 0],
      [0, 0, 0.5]
    ]
  ],
  centersSym: [
    [0, 0, 0]
  ],
  centersUnit: [
    [0, 0, 0]
  ]
};
