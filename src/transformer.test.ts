import { transformGraphData, RawData, formatAddress } from './transformer';

describe('Graph Data Transformer', () => {

  // เคสปกติ
  it('should transform standard nodes and edges correctly', () => {
    // Arrange
    const mockData: RawData = {
      nodes: [
        { id: 'node-1', type: 'input', data: {} },
        { id: 'node-2', type: 'process', data: {} },
        { id: 'node-3', type: 'output', data: {} }
      ],
      edges: [
        { id: 'edge-1', source: 'node-1', target: 'node-2' },
        { id: 'edge-2', source: 'node-2', target: 'node-3' }
      ]
    };

    // Act
    const result = transformGraphData(mockData);

    // Assert
    expect(result.Nodes).toEqual(['input', 'process', 'output']);
    expect(result.addressIn).toEqual(['', 'node-1', 'node-2']);
    expect(result.addressOut).toEqual(['node-2', 'node-3', '']);
  });

  // เคส Multiple Out
  it('should handle multiple outputs gracefully as an array', () => {
    const mockData: RawData = {
      nodes: [
        { id: 'n1', type: 'start', data: {} },
        { id: 'n2', type: 'end-A', data: {} },
        { id: 'n3', type: 'end-B', data: {} }
      ],
      edges: [
        { id: 'e1', source: 'n1', target: 'n2' },
        { id: 'e2', source: 'n1', target: 'n3' }
      ]
    };

    const result = transformGraphData(mockData);
    expect(result.addressOut[0]).toEqual(['n2', 'n3']);
  });

  // Helper Function
  describe('formatAddress Helper', () => {
    it('should return empty string if no addresses', () => {
      expect(formatAddress([])).toBe('');
      expect(formatAddress(undefined)).toBe('');
    });

    it('should return single string if 1 address', () => {
      expect(formatAddress(['node-a'])).toBe('node-a');
    });

    it('should return array if multiple addresses', () => {
      expect(formatAddress(['node-a', 'node-b'])).toEqual(['node-a', 'node-b']);
    });
  });

});