
"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Wand2, Loader2, Save, Trash2, Image as ImageIcon, Eye } from "lucide-react";
import { adminContentGenerator } from "@/ai/flows/admin-content-generator";
import { useToast } from "@/hooks/use-toast";

export default function AdminInventoryPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("rooms");
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Room form state
  const [roomData, setRoomData] = useState({
    name: "",
    capacity: 2,
    price: 0,
    description: "",
    keyFeatures: ""
  });

  const handleGenerateContent = async () => {
    setIsGenerating(true);
    try {
      const features = roomData.keyFeatures.split(",").map(f => f.trim()).filter(f => f !== "");
      const result = await adminContentGenerator({
        itemType: activeTab === "rooms" ? "room" : "tour",
        name: roomData.name,
        capacity: roomData.capacity,
        price: roomData.price,
        keyFeatures: features,
        existingDescription: roomData.description
      });
      
      setRoomData(prev => ({ ...prev, description: result.generatedText }));
      toast({
        title: "Content Generated!",
        description: "AI has created an engaging description for your listing.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation failed",
        description: "Could not generate content at this time.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-secondary/10">
      <Navbar />
      <main className="flex-grow container mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Inventory Management</h1>
            <p className="text-muted-foreground">Add and manage your rooms and tour packages.</p>
          </div>
          <Button className="gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>

        <Tabs defaultValue="rooms" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 max-w-md mb-8">
            <TabsTrigger value="rooms">Accommodations</TabsTrigger>
            <TabsTrigger value="tours">Tour Packages</TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Item Details</CardTitle>
                  <CardDescription>Enter the core details for this {activeTab === "rooms" ? "room" : "tour"}.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name / Title</label>
                      <Input 
                        placeholder={activeTab === "rooms" ? "e.g. Deluxe Shore Cottage" : "e.g. Island Adventure"} 
                        value={roomData.name}
                        onChange={e => setRoomData({...roomData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Base Price (₱)</label>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={roomData.price}
                        onChange={e => setRoomData({...roomData, price: parseInt(e.target.value) || 0})}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Capacity / Max Guests</label>
                      <Input 
                        type="number" 
                        placeholder="2" 
                        value={roomData.capacity}
                        onChange={e => setRoomData({...roomData, capacity: parseInt(e.target.value) || 0})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Image Upload</label>
                      <Button variant="outline" className="w-full gap-2 border-dashed">
                        <ImageIcon className="h-4 w-4" />
                        Choose File
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium">Description</label>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary hover:text-primary/80 gap-1.5 h-8 px-2"
                        onClick={handleGenerateContent}
                        disabled={isGenerating || !roomData.name}
                      >
                        {isGenerating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Wand2 className="h-3 w-3" />}
                        AI Generate
                      </Button>
                    </div>
                    <Textarea 
                      placeholder="Write a compelling description..." 
                      className="min-h-[150px]" 
                      value={roomData.description}
                      onChange={e => setRoomData({...roomData, description: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Key Features (comma separated)</label>
                    <Input 
                      placeholder="e.g. Ocean view, Air-conditioned, Breakfast included" 
                      value={roomData.keyFeatures}
                      onChange={e => setRoomData({...roomData, keyFeatures: e.target.value})}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Live Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="h-32 bg-secondary/30 flex items-center justify-center">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm">{roomData.name || "Unnamed Item"}</h4>
                        <span className="text-primary font-bold text-xs">₱{roomData.price}</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground line-clamp-3">
                        {roomData.description || "Enter a description or use AI to generate one."}
                      </p>
                      <div className="flex gap-1 pt-2">
                        {roomData.keyFeatures.split(",").slice(0, 2).map((tag, i) => (
                          tag.trim() && <span key={i} className="bg-accent/20 text-accent-foreground text-[8px] px-1.5 py-0.5 rounded-full">{tag.trim()}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Existing {activeTab === "rooms" ? "Rooms" : "Tours"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[1, 2].map(i => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-md hover:bg-secondary/50 border group">
                      <span className="text-sm font-medium truncate max-w-[150px]">
                        {activeTab === "rooms" ? `Cottage #${i}` : `Tour Package #${i}`}
                      </span>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="View Details">
                          <Eye className="h-3.5 w-3.5 text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7"><Plus className="h-3 w-3" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><Trash2 className="h-3 w-3" /></Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}
