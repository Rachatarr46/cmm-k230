import Image from "next/image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Hero Section */}
      <section className="text-center py-8 md:py-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to K230 Board
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 px-4">
          Canmv K230 AI SoC Development Board - Your Gateway to AI Development
        </p>

        {/* Board Image */}
        <div className="flex justify-center my-8 md:my-12">
          <div className="relative w-full max-w-xl px-4">
            <Image
              src="/board-k230-1.png"
              alt="Canmv K230 Board"
              width={600}
              height={375}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>

        {/* Quick Links with Alert Dialog */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 md:mt-12 px-4">
          {/* View Specifications Dialog */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="w-full sm:w-auto px-6 py-3 bg-black text-white hover:bg-gray-800">
                View Specifications
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>K230 Specifications</AlertDialogTitle>
                <AlertDialogDescription>
                  View detailed specifications of the Canmv K230 AI SoC Development Board.
                  Would you like to proceed to the specifications page?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction asChild>
                  <a href="/specs" className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                    Go to Specifications
                  </a>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          {/* Explore Features Dialog */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto px-6 py-3">
                Explore Features
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>K230 Features</AlertDialogTitle>
                <AlertDialogDescription>
                  Discover the powerful features and capabilities of the Canmv K230 board.
                  Would you like to explore the features page?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction asChild>
                  <a href="/features" className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                    Explore Features
                  </a>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </section>

      {/* Add your content sections below */}
      {/* Example: About section, Features highlight, etc. */}
    </div>
  );
}
