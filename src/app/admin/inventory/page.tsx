"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WandSparkles, Loader2, Save, Trash2, Eye, Database, ShieldAlert } from "lucide-react";
import { adminContentGenerator } from "@/ai/flows/admin-content-generator";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking, useUser, useDoc } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function AdminInventoryPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [activeTab, setActiveTab] = useState("rooms");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  
  const adminDocRef = useMemoFirebase(() => 
    (firestore && user) ? doc(firestore, "roles_admin", user.uid) : null, 
    [firestore, user]
  );
  
  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminDocRef);
  
  const isMasterAdminEmail = user?.email?.toLowerCase() === "admin@gmail.com";
  const hasAdminRecord = !!adminRole;

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    capacity: "",
    price: "",
    description: "",
    keyFeatures: "",
    imageUrl: "https://picsum.photos/seed/resort/600/400"
  });

  const roomsQuery = useMemoFirebase(() => firestore ? collection(firestore, "rooms") : null, [firestore]);
  const toursQuery = useMemoFirebase(() => firestore ? collection(firestore, "tours") : null, [firestore]);

  const { data: rooms } = useCollection(roomsQuery);
  const { data: tours } = useCollection(toursQuery);

  const handleSeedData = async () => {
    if (!firestore) return;
    setIsSeeding(true);
    try {
      const roomsCol = collection(firestore, "rooms");
      const sampleRooms = [
        {
          name: "Floating cottage",
          price: 4500,
          capacity: "10-15",
          imageUrl: PlaceHolderImages.find(img => img.id === "floating-cottage")?.imageUrl || "",
          description: "Our premier over-water experience. This floating cottage offers panoramic views of the bay and direct access to the sea for a refreshing morning swim.",
          keyFeatures: ["Over-water", "Private Deck", "2 Bedrooms", "Solar Powered"]
        },
        {
          name: "Standard Shore Cottage",
          price: 2500,
          capacity: "2",
          imageUrl: PlaceHolderImages.find(img => img.id === "beachfront-villa")?.imageUrl || "",
          description: "Nestled just steps away from the crystal clear waters of Balatasan, our Standard Shore Cottage offers an authentic tropical experience.",
          keyFeatures: ["Beachfront", "Air Conditioning", "Queen Bed", "Free WiFi"]
        }
      ];

      for (const room of sampleRooms) {
        addDocumentNonBlocking(roomsCol, room);
      }

      const toursCol = collection(firestore, "tours");
      const sampleTours = [
        {
          title: "Aslom Island Hopping",
          name: "Aslom Island Hopping",
          category: "island-hopping",
          price: 1500,
          pricePerPerson: 1000, 
          duration: "Full Day",
          imageUrl: "https://lakbay-v3.poggerss.com/places/111/gallery/20251210065541_76f0db3b.jpg",
          description: "Aslom Islet in Bulalacao got its name from the Cebuano word aslom meaning 'sour'. It's known for its stunning white sand and turquoise waters.",
          keyFeatures: ["Island Hopping", "White Sand", "Snorkeling"]
        },
        {
          title: "Water activity splash",
          name: "Water activity splash",
          category: "water-activities",
          price: 1800,
          pricePerPerson: 1000, 
          duration: "4 Hours",
          imageUrl: PlaceHolderImages.find(img => img.id === "water-activity")?.imageUrl || "",
          description: "A comprehensive water sports package including kayaking, stand-up paddleboarding, and a guided snorkeling session in the marine sanctuary.",
          keyFeatures: ["Water Activity", "Kayaking", "Snorkeling", "Safety Gear"]
        }
      ];

      for (const tour of sampleTours) {
        addDocumentNonBlocking(toursCol, tour);
      }

      toast({ title: "Database Seeded", description: "Cottages and Activities have been added." });
    } catch (e) {
      toast({ variant: "destructive", title: "Seeding failed" });
    } finally {
      setIsSeeding(false);
    }
  };

  const handleGenerateContent = async () => {
    if (!formData.name) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter a name or title first.",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const features = formData.keyFeatures.split(",").map(f => f.trim()).filter(f => f !== "");
      const result = await adminContentGenerator({
        itemType: activeTab === "rooms" ? "room" : "tour",
        name: formData.name,
        title: formData.name,
        capacity: formData.capacity,
        price: Number(formData.price) || 0,
        keyFeatures: features,
        existingDescription: formData.description
      });
      
      setFormData(prev => ({ ...prev, description: result.generatedText }));
      toast({
        title: "Content Generated!",
        description: "AI has created an engaging description for your listing.",
      });
    } catch (error) {
      console.error("Content generation error:", error);
      toast({
        variant: "destructive",
        title: "Generation failed",
        description: "Could not generate content at this time.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!firestore || !formData.name) return;
    
    const collectionName = activeTab === "rooms" ? "rooms" : "tours";
    const collectionRef = collection(firestore, collectionName);
    
    const data = {
      ...formData,
      price: Number(formData.price) || 0,
      category: activeTab,
      keyFeatures: formData.keyFeatures.split(",").map(f => f.trim()).filter(f => f !== "")
    };

    if (formData.id) {
      const docRef = doc(firestore, collectionName, formData.id);
      setDocumentNonBlocking(docRef, data, { merge: true });
    } else {
      addDocumentNonBlocking(collectionRef, data);
    }

    toast({ title: "Saved", description: "Item has been saved to the catalog." });
    setFormData({ id: "", name: "", capacity: "", price: "", description: "", keyFeatures: "", imageUrl: "https://picsum.photos/seed/resort/600/400" });
  };

  const handleDelete = (id: string) => {
    if (!firestore) return;
    const collectionName = activeTab === "rooms" ? "rooms" : "tours";
    const docRef = doc(firestore, collectionName, id);
    deleteDocumentNonBlocking(docRef);
    toast({ title: "Deleted", description: "Item removed from inventory." });
  };

  if (isUserLoading || isAdminRoleLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!isMasterAdminEmail && !hasAdminRecord) {
    return (
      <div className="flex min-h-screen flex-col bg-secondary/10">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-4">
          <Card className="max-w-md text-center border-none shadow-xl">
            <CardHeader>
              <div className="mx-auto bg-destructive/10 p-4 rounded-full w-fit mb-4">
                <ShieldAlert className="h-12 w-12 text-destructive" />
              </div>
              <CardTitle>Access Restricted</CardTitle>
              <CardDescription>
                You do not have administrative privileges to manage inventory.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/">
                <Button>Return Home</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const items = activeTab === "rooms" 
    ? rooms 
    : tours?.filter(item => {
        if (activeTab === "island-hopping") return item.category === "island-hopping";
        if (activeTab === "water-activities") return item.category === "water-activities";
        return true;
      });

  return (
    <div className="flex min-h-screen flex-col bg-secondary/10">
      <Navbar />
      <main className="flex-grow container mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Inventory Management</h1>
            <p className="text-muted-foreground">Add and manage your cottages and activities.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2" onClick={handleSeedData} disabled={isSeeding}>
              <Database className="h-4 w-4" />
              Seed Demo Data
            </Button>
            <Button className="gap-2" onClick={handleSave}>
              <Save className="h-4 w-4" />
              {formData.id ? "Update Item" : "Save New Item"}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="rooms" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 max-w-2xl mb-8">
            <TabsTrigger value="rooms">Cottages</TabsTrigger>
            <TabsTrigger value="island-hopping">Island Hopping</TabsTrigger>
            <TabsTrigger value="water-activities">Water Activities</TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Item Details</CardTitle>
                  <CardDescription>
                    Enter the core details for this {activeTab === "rooms" ? "cottage" : activeTab === "island-hopping" ? "island hopping tour" : "water activity"}.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name / Title</label>
                      <Input 
                        placeholder={activeTab === "rooms" ? "e.g. Floating cottage" : "e.g. Island hopping tour"} 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Base Price (₱)</label>
                      <Input 
                        type="number" 
                        placeholder="" 
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Capacity / Max Guests</label>
                      <Input 
                        type="text" 
                        placeholder="e.g. 10-15" 
                        value={formData.capacity}
                        onChange={e => setFormData({...formData, capacity: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Image URL</label>
                      <Input 
                        placeholder="https://..." 
                        value={formData.imageUrl}
                        onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium">Description</label>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary hover:text-primary/80 gap-2 h-8 px-2 font-medium"
                        onClick={handleGenerateContent}
                        disabled={isGenerating || !formData.name}
                      >
                        {isGenerating ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <WandSparkles className="h-4 w-4" />
                        )}
                        AI Generate
                      </Button>
                    </div>
                    <Textarea 
                      placeholder="Write a compelling description..." 
                      className="min-h-[150px]" 
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Key Features (comma separated)</label>
                    <Input 
                      placeholder="e.g. Ocean view, Air-conditioned, Breakfast included" 
                      value={formData.keyFeatures}
                      onChange={e => setFormData({...formData, keyFeatures: e.target.value})}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Existing {activeTab === "rooms" ? "Cottages" : "Tours"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 max-h-[500px] overflow-auto">
                  {items?.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">No items found.</p>
                  ) : items?.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-md hover:bg-secondary/50 border group">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium truncate max-w-[150px]">
                          {item.name || item.title}
                        </span>
                        <span className="text-xs text-muted-foreground">₱{item.price || item.pricePerPerson}</span>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7"
                          onClick={() => setFormData({
                            id: item.id,
                            name: item.name || item.title || "",
                            capacity: item.capacity?.toString() || "",
                            price: item.price?.toString() || item.pricePerPerson?.toString() || "",
                            description: item.description || "",
                            keyFeatures: Array.isArray(item.keyFeatures) ? item.keyFeatures.join(", ") : "",
                            imageUrl: item.imageUrl || ""
                          })}
                        >
                          <Eye className="h-3.5 w-3.5 text-blue-500" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 text-destructive"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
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
