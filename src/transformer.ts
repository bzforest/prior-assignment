export interface Edge {
    id: string;
    source: string;
    target: string;
  }
  
  export interface Node {
    id: string;
    type: string;
    data: Record<string, unknown>;
  }
  
  export interface RawData {
    edges: Edge[];
    nodes: Node[];
  }
  
  export function formatAddress(addresses: string[] | undefined): string | string[] {
    if (!addresses || addresses.length === 0) return "";
    if (addresses.length === 1) return addresses[0]!;
    return addresses;
  }
  
  export function transformGraphData(rawData: RawData) {
    const inMap: Record<string, string[]> = {};
    const outMap: Record<string, string[]> = {};
  
    rawData.edges.forEach((edge) => {
      if (!inMap[edge.target]) inMap[edge.target] = [];
      inMap[edge.target].push(edge.source);
  
      if (!outMap[edge.source]) outMap[edge.source] = [];
      outMap[edge.source].push(edge.target);
    });
  
    const Nodes: string[] = [];
    const addressIn: (string | string[])[] = [];
    const addressOut: (string | string[])[] = [];
  
    rawData.nodes.forEach((node) => {
      Nodes.push(node.type);
      addressIn.push(formatAddress(inMap[node.id]));
      addressOut.push(formatAddress(outMap[node.id]));
    });
  
    return { Nodes, addressIn, addressOut };
  }