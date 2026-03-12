// Utilitários para impressão de cálculos

export const generatePrintContent = (
  title: string,
  inputs: { label: string; value: string }[],
  results: { label: string; value: string; highlight?: boolean }[]
): string => {
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR');
  const timeStr = now.toLocaleTimeString('pt-BR');

  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title} - Leandro Souza Eletrotécnica</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 40px;
          color: #1e293b;
          background: white;
        }
        
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px solid #1e40af;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        
        .logo-section {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .logo {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #1e40af, #3b82f6);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .logo svg {
          width: 30px;
          height: 30px;
          fill: white;
        }
        
        .company-info h1 {
          font-size: 20px;
          color: #1e40af;
          margin-bottom: 2px;
        }
        
        .company-info p {
          font-size: 12px;
          color: #64748b;
        }
        
        .crt-badge {
          background: #f1f5f9;
          padding: 10px 15px;
          border-radius: 8px;
          text-align: right;
        }
        
        .crt-badge span {
          font-size: 10px;
          color: #64748b;
          display: block;
        }
        
        .crt-badge strong {
          font-size: 14px;
          color: #1e40af;
        }
        
        .title-section {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .title-section h2 {
          font-size: 24px;
          color: #1e293b;
          margin-bottom: 5px;
        }
        
        .title-section p {
          color: #64748b;
          font-size: 14px;
        }
        
        .section {
          margin-bottom: 25px;
        }
        
        .section-title {
          font-size: 14px;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
          padding-bottom: 5px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
        }
        
        th, td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #e2e8f0;
        }
        
        th {
          background: #f8fafc;
          font-weight: 600;
          color: #475569;
          font-size: 13px;
        }
        
        td {
          font-size: 14px;
        }
        
        .results-table td:last-child {
          font-weight: 600;
          color: #1e40af;
        }
        
        .highlight-row td {
          background: #fef3c7;
          font-weight: 600;
        }
        
        .highlight-row td:last-child {
          color: #f97316;
          font-size: 16px;
        }
        
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          color: #64748b;
        }
        
        .footer-left span {
          display: block;
          margin-bottom: 3px;
        }
        
        .footer-right {
          text-align: right;
        }
        
        .footer-right strong {
          color: #1e40af;
        }
        
        .watermark {
          position: fixed;
          bottom: 20px;
          right: 40px;
          opacity: 0.1;
          font-size: 100px;
          font-weight: bold;
          color: #1e40af;
          pointer-events: none;
        }
        
        @media print {
          body {
            padding: 20px;
          }
          
          .header, .section, .footer {
            page-break-inside: avoid;
          }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo-section">
          <div class="logo">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <div class="company-info">
            <h1>Leandro Souza</h1>
            <p>Técnico em Eletrotécnica</p>
          </div>
        </div>
        <div class="crt-badge">
          <span>Registro Profissional</span>
          <strong>CRT-BA 03535333512</strong>
        </div>
      </div>
      
      <div class="title-section">
        <h2>${title}</h2>
        <p>Relatório de Cálculo Técnico</p>
      </div>
      
      <div class="section">
        <div class="section-title">Dados de Entrada</div>
        <table>
          <thead>
            <tr>
              <th>Parâmetro</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            ${inputs.map(input => `
              <tr>
                <td>${input.label}</td>
                <td>${input.value}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      
      <div class="section">
        <div class="section-title">Resultados do Cálculo</div>
        <table class="results-table">
          <thead>
            <tr>
              <th>Resultado</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            ${results.map(result => `
              <tr class="${result.highlight ? 'highlight-row' : ''}">
                <td>${result.label}</td>
                <td>${result.value}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      
      <div class="footer">
        <div class="footer-left">
          <span><strong>Contato:</strong> (71) 99178-2319</span>
          <span><strong>E-mail:</strong> leog3@live.com</span>
          <span><strong>Localização:</strong> Salvador - BA</span>
        </div>
        <div class="footer-right">
          <span><strong>Data:</strong> ${dateStr}</span>
          <span><strong>Hora:</strong> ${timeStr}</span>
        </div>
      </div>
      
      <div class="watermark">⚡</div>
    </body>
    </html>
  `;
};

export const printCalculation = (
  title: string,
  inputs: { label: string; value: string }[],
  results: { label: string; value: string; highlight?: boolean }[]
): void => {
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(generatePrintContent(title, inputs, results));
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  }
};

// Tabela NBR 5410 para dimensionamento de condutores
export const conductorTable: { section: number; capacity: number; resistance: number }[] = [
  { section: 1.5, capacity: 15.5, resistance: 12.1 },
  { section: 2.5, capacity: 21, resistance: 7.41 },
  { section: 4, capacity: 28, resistance: 4.61 },
  { section: 6, capacity: 36, resistance: 3.08 },
  { section: 10, capacity: 50, resistance: 1.83 },
  { section: 16, capacity: 68, resistance: 1.15 },
  { section: 25, capacity: 89, resistance: 0.727 },
  { section: 35, capacity: 111, resistance: 0.524 },
  { section: 50, capacity: 134, resistance: 0.387 },
  { section: 70, capacity: 171, resistance: 0.268 },
  { section: 95, capacity: 207, resistance: 0.193 },
  { section: 120, capacity: 239, resistance: 0.153 },
  { section: 150, capacity: 275, resistance: 0.124 },
  { section: 185, capacity: 314, resistance: 0.0991 },
  { section: 240, capacity: 369, resistance: 0.0754 },
];

export const findConductorSection = (current: number): { section: number; resistance: number; capacity: number } => {
  for (const row of conductorTable) {
    if (row.capacity >= current) {
      return { section: row.section, resistance: row.resistance, capacity: row.capacity };
    }
  }
  return { section: 240, resistance: 0.0754, capacity: 369 };
};

// Fatores de correção por tipo de instalação
export const installationFactors: Record<string, number> = {
  'eletroduto_parede': 0.87,
  'eletroduto_piso': 0.79,
  'canaleta': 0.87,
  'parede_exterior': 0.87,
  'ar_multicondutor': 0.87,
  'ar_unicondutor': 1.00,
  'bandeja': 0.87,
  'diretamente_enterrado': 0.87,
};
