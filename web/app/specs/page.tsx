import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { Camera, Plug, Monitor, Zap } from 'lucide-react';

export default function SpecsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Specifications
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Canmv K230 AI SoC Development Board - Complete Specifications
          </p>

        {/* Ship Image */}
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-2xl">
            <Image
              src="/ship-230.png"
              alt="Canmv K230 Ship"
              width={800}
              height={500}
              className="w-full h-auto rounded-lg"
              priority
            />
          </div>
        </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              Processor
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">CPU Core</p>
                <p className="font-medium text-gray-900 dark:text-white">Dual-core RISC-V</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Architecture</p>
                <p className="font-medium text-gray-900 dark:text-white">Big.LITTLE (RV64GC)</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Big Core</p>
                <p className="font-medium text-gray-900 dark:text-white">1.0 GHz</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Little Core</p>
                <p className="font-medium text-gray-900 dark:text-white">750 MHz</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                <span className="text-2xl">🧠</span>
              </div>
              AI Accelerator (KPU)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Performance</p>
                <p className="font-medium text-gray-900 dark:text-white">0.8 TOPS @ 500MHz</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Support</p>
                <p className="font-medium text-gray-900 dark:text-white">INT8 / INT16</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Features</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="secondary">CNN</Badge>
                  <Badge variant="secondary">Transformers</Badge>
                  <Badge variant="secondary">YOLO</Badge>
                  <Badge variant="secondary">MobileNet</Badge>
                  <Badge variant="secondary">ResNet</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <span className="text-2xl">💾</span>
              </div>
              Memory & Storage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">System Memory</p>
                <p className="font-medium text-gray-900 dark:text-white">1GB / 2GB DDR3</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">On-chip SRAM</p>
                <p className="font-medium text-gray-900 dark:text-white">2.5MB</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">eMMC Flash</p>
                <p className="font-medium text-gray-900 dark:text-white">eMMC 5.1 Support</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">SD Card</p>
                <p className="font-medium text-gray-900 dark:text-white">SD 3.0 UHS-I</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <Monitor className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              Video & Image Processing
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">ISP (Image Signal Processor)</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">3F ISP</Badge>
                <Badge variant="outline">WDR</Badge>
                <Badge variant="outline">HDR</Badge>
                <Badge variant="outline">Multiple Camera Inputs</Badge>
              </div>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Video Encoding</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">H.264 / H.265</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">4K @ 30fps</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">MJPEG</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">1080P @ 60fps</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Plug className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              Peripherals & Interfaces
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">GPIO</p>
                <p className="font-medium text-gray-900 dark:text-white">Multiple pins</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">I2C / SPI</p>
                <p className="font-medium text-gray-900 dark:text-white">Multiple channels</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">UART</p>
                <p className="font-medium text-gray-900 dark:text-white">Multiple ports</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ethernet</p>
                <p className="font-medium text-gray-900 dark:text-white">10/100/1000 Mbps</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">USB</p>
                <p className="font-medium text-gray-900 dark:text-white">USB 2.0 / 3.0</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">WiFi/BT</p>
                <p className="font-medium text-gray-900 dark:text-white">Optional module</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg">
                <Camera className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              Camera Interfaces
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">MIPI CSI-2</Badge>
              <Badge variant="secondary">DVP</Badge>
              <Badge variant="secondary">Multiple Inputs</Badge>
              <Badge variant="secondary">High Resolution Support</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-cyan-100 dark:bg-cyan-900/20 rounded-lg">
                <Zap className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              Power
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Power Supply</p>
                <p className="font-medium text-gray-900 dark:text-white">5V DC</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Power Consumption</p>
                <p className="font-medium text-gray-900 dark:text-white">Low Power Design</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}