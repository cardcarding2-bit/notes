import React from 'react';
import { DiagramType } from '../types/notes';
import {
  AlphabetEjotyDiagram,
  BloodRelationTreeDiagram,
  VennDiagramExplorer,
  SeatingArrangementDiagram,
  SyllogismVennVisualizer,
  FigureCountingVisualizer,
  CubeDiceSimulator,
  PaperFoldingVisualizer,
} from './diagrams/ReasoningDiagrams';
import {
  ComputerBlockDiagram,
  MemoryHierarchyPyramid,
  MsWordMailMergeDiagram,
  ExcelCellRefSimulator,
  InternetFlowDiagram,
  CiaTriadDiagram,
  CyberThreatInspector,
} from './diagrams/DigitalDiagrams';

interface InteractiveDiagramProps {
  type: DiagramType;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ type }) => {
  switch (type) {
    case 'alphabet-ejoty':
      return <AlphabetEjotyDiagram />;
    case 'blood-relations':
      return <BloodRelationTreeDiagram />;
    case 'venn-diagram':
      return <VennDiagramExplorer />;
    case 'seating-arrangement':
      return <SeatingArrangementDiagram />;
    case 'syllogism-venn':
      return <SyllogismVennVisualizer />;
    case 'figure-counting':
      return <FigureCountingVisualizer />;
    case 'cube-dice':
      return <CubeDiceSimulator />;
    case 'paper-folding':
      return <PaperFoldingVisualizer />;
    case 'computer-block':
      return <ComputerBlockDiagram />;
    case 'memory-hierarchy':
      return <MemoryHierarchyPyramid />;
    case 'ms-word-merge':
      return <MsWordMailMergeDiagram />;
    case 'excel-cell-ref':
      return <ExcelCellRefSimulator />;
    case 'internet-flow':
      return <InternetFlowDiagram />;
    case 'cia-triad':
      return <CiaTriadDiagram />;
    case 'cyber-threats':
      return <CyberThreatInspector />;
    default:
      return null;
  }
};
