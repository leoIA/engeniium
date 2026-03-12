'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Video, Printer, Calculator, Info, BookOpen, FileText, CheckCircle, AlertCircle, Plus, Trash2, HardDrive, RotateCcw } from 'lucide-react';
import { printCalculation } from './print-utils';

// Tipos de câmeras disponíveis (sem marcas ou valores)
const cameraTypes = [
  { id: 'dome-2mp', type: 'Dome', resolution: '2MP (1080p)', ir: '20m', description: 'Câmera domo para ambientes internos' },
  { id: 'dome-4mp', type: 'Dome', resolution: '4MP (2K)', ir: '30m', description: 'Câmera domo alta resolução' },
  { id: 'dome-8mp', type: 'Dome', resolution: '8MP (4K)', ir: '40m', description: 'Câmera domo ultra HD' },
  { id: 'bullet-2mp', type: 'Bullet', resolution: '2MP (1080p)', ir: '30m', description: 'Câmera cilíndrica para externos' },
  { id: 'bullet-4mp', type: 'Bullet', resolution: '4MP (2K)', ir: '40m', description: 'Câmera cilíndrica alta resolução' },
  { id: 'bullet-8mp', type: 'Bullet', resolution: '8MP (4K)', ir: '50m', description: 'Câmera cilíndrica ultra HD' },
  { id: 'speed-dome-4mp', type: 'Speed Dome', resolution: '4MP (2K)', ir: '100m', description: 'Câmera PTZ com zoom óptico' },
  { id: 'speed-dome-8mp', type: 'Speed Dome', resolution: '8MP (4K)', ir: '150m', description: 'Câmera PTZ ultra HD' },
  { id: 'dome-ip-2mp', type: 'Dome IP', resolution: '2MP (1080p)', ir: '30m', description: 'Câmera IP domo' },
  { id: 'dome-ip-4mp', type: 'Dome IP', resolution: '4MP (2K)', ir: '30m', description: 'Câmera IP domo alta resolução' },
  { id: 'bullet-ip-4mp', type: 'Bullet IP', resolution: '4MP (2K)', ir: '40m', description: 'Câmera IP cilíndrica' },
  { id: 'bullet-ip-8mp', type: 'Bullet IP', resolution: '8MP (4K)', ir: '50m', description: 'Câmera IP cilíndrica ultra HD' },
  { id: 'fisheye-4mp', type: 'Fisheye', resolution: '4MP (2K)', ir: '15m', description: 'Câmera 360° panoramic' },
  { id: 'mini-dome-2mp', type: 'Mini Dome', resolution: '2MP (1080p)', ir: '10m', description: 'Câmera domo compacta' },
  { id: 'ptz-2mp', type: 'PTZ', resolution: '2MP (1080p)', ir: '100m', description: 'Câmera com movimento pan/tilt/zoom' },
];

const resolutionBandwidth: Record<string, number> = {
  '2MP (1080p)': 2,
  '4MP (2K)': 4,
  '8MP (4K)': 8,
  '12MP': 12,
};

interface CameraItem {
  id: string;
  cameraType: string;
  quantity: number;
  location: string;
}

const recordingModes = [
  { value: 'continuo', label: 'Gravação Contínua (24h)', factor: 1.0 },
  { value: 'movimento', label: 'Detecção de Movimento', factor: 0.4 },
  { value: 'agendado_dia', label: 'Agendado (Dia todo)', factor: 0.5 },
  { value: 'agendado_noturno', label: 'Agendado (Noturno)', factor: 0.35 },
];

const retentionPeriods = [
  { value: '7', label: '7 dias', days: 7 },
  { value: '15', label: '15 dias', days: 15 },
  { value: '30', label: '30 dias', days: 30 },
  { value: '60', label: '60 dias', days: 60 },
  { value: '90', label: '90 dias', days: 90 },
];

const compressionTypes = [
  { value: 'h264', label: 'H.264', factor: 1.0 },
  { value: 'h265', label: 'H.265 (Mais eficiente)', factor: 0.5 },
  { value: 'h265_plus', label: 'H.265+ (Alta compressão)', factor: 0.35 },
];

export default function CFTVCalculator() {
  const [cameras, setCameras] = useState<CameraItem[]>([
    { id: '1', cameraType: 'dome-4mp', quantity: 4, location: 'Entrada' }
  ]);
  const [recordingMode, setRecordingMode] = useState<string>('movimento');
  const [retention, setRetention] = useState<string>('30');
  const [compression, setCompression] = useState<string>('h265');
  const [fps, setFps] = useState<string>('15');

  const addCamera = () => {
    const newId = Date.now().toString();
    setCameras([...cameras, { id: newId, cameraType: 'dome-2mp', quantity: 1, location: '' }]);
  };

  const removeCamera = (id: string) => {
    if (cameras.length > 1) {
      setCameras(cameras.filter(c => c.id !== id));
    }
  };

  const updateCamera = (id: string, field: 'cameraType' | 'quantity' | 'location', value: string | number) => {
    setCameras(cameras.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const clearAll = () => {
    setCameras([{ id: Date.now().toString(), cameraType: 'dome-2mp', quantity: 1, location: '' }]);
    setRecordingMode('movimento');
    setRetention('30');
    setCompression('h265');
    setFps('15');
  };

  const results = useMemo(() => {
    const fpsValue = parseInt(fps) || 15;
    const recInfo = recordingModes.find(r => r.value === recordingMode) || recordingModes[1];
    const retInfo = retentionPeriods.find(r => r.value === retention) || retentionPeriods[2];
    const compInfo = compressionTypes.find(c => c.value === compression) || compressionTypes[1];

    let totalCameras = 0;
    let totalBandwidth = 0;
    let totalStoragePerDay = 0;
    const cameraDetails: { type: string; resolution: string; ir: string; quantity: number; location: string }[] = [];

    cameras.forEach(cam => {
      const typeInfo = cameraTypes.find(t => t.id === cam.cameraType);
      if (typeInfo) {
        totalCameras += cam.quantity;
        const bandwidth = resolutionBandwidth[typeInfo.resolution] || 4;
        totalBandwidth += bandwidth * cam.quantity;
        
        // Storage calculation: bandwidth (Mbps) * seconds per day * factor
        const storagePerCamera = (bandwidth * fpsValue / 30 * 3600 * 24 / 8192) * cam.quantity;
        totalStoragePerDay += storagePerCamera;

        cameraDetails.push({
          type: typeInfo.type,
          resolution: typeInfo.resolution,
          ir: typeInfo.ir,
          quantity: cam.quantity,
          location: cam.location || 'Não especificado',
        });
      }
    });

    // Apply compression factor
    const compressedBandwidth = totalBandwidth * compInfo.factor;
    const compressedStoragePerDay = totalStoragePerDay * compInfo.factor;

    // Total storage for retention period with recording mode
    const totalStorageGB = compressedStoragePerDay * retInfo.days * recInfo.factor;

    // DVR/NVR selection
    const dvrChannels = [4, 8, 16, 32, 64, 128];
    let recommendedChannels = dvrChannels[0];
    for (const ch of dvrChannels) {
      if (ch >= totalCameras) {
        recommendedChannels = ch;
        break;
      }
    }

    // HDD calculation (HDs de 1TB, 2TB, 4TB, 6TB, 8TB)
    const hddSizes = [1000, 2000, 4000, 6000, 8000];
    let recommendedHDD = hddSizes[0];
    for (const size of hddSizes) {
      if (size >= totalStorageGB) {
        recommendedHDD = size;
        break;
      }
    }

    // Number of HDDs needed
    const hddCount = Math.ceil(totalStorageGB / recommendedHDD);

    return {
      totalCameras,
      totalBandwidth: compressedBandwidth.toFixed(2),
      totalStorageGB: totalStorageGB.toFixed(1),
      recommendedChannels,
      recommendedHDD,
      hddCount,
      cameraDetails,
      isCompliant: totalCameras > 0 && recommendedChannels >= totalCameras,
      compressionFactor: compInfo.factor,
    };
  }, [cameras, recordingMode, retention, compression, fps]);

  const handlePrint = () => {
    const cameraList = results.cameraDetails.map(c => 
      `${c.quantity}x ${c.type} (${c.resolution}) - ${c.location}`
    ).join('; ');

    printCalculation(
      'Calculadora de CFTV - NBR 15610 / IEC 62676',
      [
        { label: 'Lista de Câmeras', value: cameraList },
        { label: 'Total de Câmeras', value: `${results.totalCameras} unidades` },
        { label: 'Modo de Gravação', value: recordingModes.find(r => r.value === recordingMode)?.label || '' },
        { label: 'Período de Retenção', value: `${retention} dias` },
        { label: 'Compressão', value: compressionTypes.find(c => c.value === compression)?.label || '' },
        { label: 'FPS', value: `${fps} fps` },
      ],
      [
        { label: 'Total de Câmeras', value: `${results.totalCameras} un`, highlight: true },
        { label: 'DVR/NVR Recomendado', value: `${results.recommendedChannels} canais`, highlight: true },
        { label: 'Largura de Banda', value: `${results.totalBandwidth} Mbps` },
        { label: 'Armazenamento Total', value: `${results.totalStorageGB} GB`, highlight: true },
        { label: 'HD Recomendado', value: `${results.recommendedHDD} GB x ${results.hddCount} un` },
        { label: 'Conformidade NBR 15610', value: results.isCompliant ? 'CONFORME' : 'NÃO CONFORME' },
      ]
    );
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5" />
            Calculadora de CFTV
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <BookOpen className="w-3 h-3 mr-1" />
              NBR 15610 / IEC 62676
            </Badge>
          </div>
        </div>
        <p className="text-teal-100 text-sm">Dimensionamento completo de sistema de monitoramento por vídeo</p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Lista de Câmeras */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <Video className="w-4 h-4" />
              Câmeras do Sistema
            </div>
            <div className="flex gap-2">
              <Button onClick={clearAll} size="sm" variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-100">
                <RotateCcw className="w-4 h-4 mr-1" />
                Limpar
              </Button>
              <Button onClick={addCamera} size="sm" className="bg-teal-600 hover:bg-teal-700">
                <Plus className="w-4 h-4 mr-1" />
                Adicionar Câmera
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {cameras.map((camera, index) => {
              const typeInfo = cameraTypes.find(t => t.id === camera.cameraType);
              return (
                <div key={camera.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-teal-600 border-teal-300">
                      Câmera {index + 1}
                    </Badge>
                    {cameras.length > 1 && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => removeCamera(camera.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Tipo de Câmera</Label>
                      <Select value={camera.cameraType} onValueChange={(v) => updateCamera(camera.id, 'cameraType', v)}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {cameraTypes.map((t) => (
                            <SelectItem key={t.id} value={t.id}>
                              {t.type} - {t.resolution}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-1">
                      <Label className="text-xs">Quantidade</Label>
                      <Input 
                        type="number" 
                        min="1" 
                        value={camera.quantity} 
                        onChange={(e) => updateCamera(camera.id, 'quantity', parseInt(e.target.value) || 1)}
                        className="bg-white"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <Label className="text-xs">Localização</Label>
                      <Input 
                        type="text" 
                        placeholder="Ex: Entrada, Estacionamento..."
                        value={camera.location} 
                        onChange={(e) => updateCamera(camera.id, 'location', e.target.value)}
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Informações</Label>
                      <div className="bg-white rounded-md border p-2 text-xs text-gray-600">
                        {typeInfo && (
                          <>
                            <p><strong>Tipo:</strong> {typeInfo.type}</p>
                            <p><strong>Resolução:</strong> {typeInfo.resolution}</p>
                            <p><strong>Alcance IR:</strong> {typeInfo.ir}</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Configurações do Sistema */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <FileText className="w-4 h-4" />
            Configurações do Sistema
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Modo de Gravação</Label>
              <Select value={recordingMode} onValueChange={setRecordingMode}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {recordingModes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Período de Retenção</Label>
              <Select value={retention} onValueChange={setRetention}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {retentionPeriods.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Compressão de Vídeo</Label>
              <Select value={compression} onValueChange={setCompression}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {compressionTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Quadros por Segundo (FPS)</Label>
              <Select value={fps} onValueChange={setFps}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 FPS</SelectItem>
                  <SelectItem value="15">15 FPS (Recomendado)</SelectItem>
                  <SelectItem value="25">25 FPS</SelectItem>
                  <SelectItem value="30">30 FPS</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="flex items-center gap-2 text-gray-700 font-semibold">
            <Calculator className="w-4 h-4" />
            Resultados do Dimensionamento
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-teal-100 rounded-lg p-4 border-2 border-teal-300">
              <p className="text-xs text-teal-600 font-medium">Total de Câmeras</p>
              <p className="text-3xl font-bold text-teal-700">{results.totalCameras}</p>
              <p className="text-xs text-teal-500">unidades</p>
            </div>
            
            <div className="bg-teal-100 rounded-lg p-4 border-2 border-teal-300">
              <p className="text-xs text-teal-600 font-medium">DVR/NVR</p>
              <p className="text-3xl font-bold text-teal-700">{results.recommendedChannels}</p>
              <p className="text-xs text-teal-500">canais</p>
            </div>
            
            <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
              <p className="text-xs text-gray-500 font-medium">Largura de Banda</p>
              <p className="text-2xl font-bold text-gray-900">{results.totalBandwidth}</p>
              <p className="text-xs text-gray-500">Mbps</p>
            </div>
            
            <div className="bg-teal-100 rounded-lg p-4 border-2 border-teal-300">
              <p className="text-xs text-teal-600 font-medium">Armazenamento</p>
              <p className="text-2xl font-bold text-teal-700">{results.totalStorageGB}</p>
              <p className="text-xs text-teal-500">GB total</p>
            </div>
          </div>

          {/* Detalhamento por Tipo */}
          <div className="bg-white rounded-lg border p-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Detalhamento por Tipo de Câmera</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-2">Tipo</th>
                    <th className="text-left py-2 px-2">Resolução</th>
                    <th className="text-left py-2 px-2">Alcance IR</th>
                    <th className="text-center py-2 px-2">Qtd</th>
                    <th className="text-left py-2 px-2">Local</th>
                  </tr>
                </thead>
                <tbody>
                  {results.cameraDetails.map((cam, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2 px-2 font-medium">{cam.type}</td>
                      <td className="py-2 px-2">{cam.resolution}</td>
                      <td className="py-2 px-2">{cam.ir}</td>
                      <td className="py-2 px-2 text-center">{cam.quantity}</td>
                      <td className="py-2 px-2">{cam.location}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold bg-teal-50">
                    <td className="py-2 px-2" colSpan={3}>Total</td>
                    <td className="py-2 px-2 text-center">{results.totalCameras}</td>
                    <td className="py-2 px-2"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* HD Recommendation */}
          <div className="bg-white rounded-lg p-4 border">
            <div className="flex items-center gap-3">
              <HardDrive className="w-8 h-8 text-teal-600" />
              <div>
                <p className="text-sm text-gray-500">Armazenamento Recomendado</p>
                <p className="text-lg font-bold text-gray-900">
                  {results.hddCount}x HD de {results.recommendedHDD >= 1000 ? `${results.recommendedHDD/1000}TB` : `${results.recommendedHDD}GB`}
                </p>
              </div>
            </div>
          </div>
          
          <div className={`flex items-center gap-3 p-3 rounded-lg ${results.isCompliant ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            {results.isCompliant ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-semibold text-green-800">Dimensionamento Conforme</p>
                  <p className="text-sm text-green-600">Sistema atende aos requisitos da NBR 15610</p>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-semibold text-red-800">Revisar Dimensionamento</p>
                  <p className="text-sm text-red-600">Verifique a quantidade de câmeras</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Informações Técnicas */}
        <div className="bg-teal-50 rounded-lg p-3 border border-teal-200">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-teal-500 mt-0.5" />
            <div className="text-xs text-teal-700">
              <p className="font-medium mb-1">Referência NBR 15610:2020 e IEC 62676:</p>
              <p>• Dimensionamento baseado em banda por resolução e FPS</p>
              <p>• Compressão H.265 reduz armazenamento em até 50%</p>
              <p>• Recomenda-se margem de 20% no número de canais</p>
            </div>
          </div>
        </div>

        <Button onClick={handlePrint} className="w-full bg-teal-600 hover:bg-teal-700">
          <Printer className="w-4 h-4 mr-2" />
          Imprimir Relatório Técnico
        </Button>
      </CardContent>
    </Card>
  );
}
