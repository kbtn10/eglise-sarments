"use client"
import { useEffect, useState, useRef } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { LogOut, Plus, Trash2, Edit2, Upload, Mail, CheckCircle, MessageSquareOff, Cross } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function AdminDashboard() {
  const [user, setUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [news, setNews] = useState([])
  const [events, setEvents] = useState([])
  const [intentions, setIntentions] = useState([])
  const [funerailles, setFunerailles] = useState([])
  
  // États pour les modales
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState("news") 
  const [editingItem, setEditingItem] = useState(null) 
  const [uploading, setUploading] = useState(false)

  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) router.push("/admin/login")
      else {
        setUser(user)
        fetchData()
      }
    }
    checkUser()
  }, [])

  const fetchData = async () => {
    const { data: msg } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    const { data: nw } = await supabase.from('news').select('*').order('created_at', { ascending: false })
    const { data: ev } = await supabase.from('events').select('*').order('event_date', { ascending: true })
    const { data: intent } = await supabase.from('intentions').select('*').order('created_at', { ascending: false })
    const { data: funs } = await supabase.from('funerailles').select('*').order('date_funerailles', { ascending: true })
    
    setMessages(msg || [])
    setNews(nw || [])
    setEvents(ev || [])
    setIntentions(intent || [])
    setFunerailles(funs || [])
  }

  // --- LOGIQUE D'UPLOAD ---
  async function uploadImage(file) {
    if (!file) return null
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const { data, error } = await supabase.storage.from('images').upload(fileName, file)
    
    if (error) throw error
    const { data: { publicUrl } } = supabase.storage.from('images').getPublicUrl(fileName)
    return publicUrl
  }

  // --- LOGIQUE SAUVEGARDE (AJOUT / MODIF) ---
  const handleSave = async (e) => {
    e.preventDefault();
    setUploading(true);
    const formData = new FormData(e.target);
    
    try {
      let payload = {};
      let table = "";

      if (modalType === "news") {
        table = "news";
        let imageUrl = formData.get('image_url');
        const imageFile = formData.get('image_file');
        if (imageFile && imageFile.size > 0) {
          imageUrl = await uploadImage(imageFile);
        }
        payload = {
          title: formData.get('title'),
          excerpt: formData.get('excerpt'),
          category: formData.get('category'),
          image_url: imageUrl || "",
          is_featured: formData.get('is_featured') === 'on'
        };
      } 
      else if (modalType === "event") {
        table = "events";
        payload = {
          title: formData.get('title'),
          description: formData.get('description'),
          category: formData.get('category'),
          location: formData.get('location'),
          day: formData.get('day'),
          month: formData.get('month'),
          event_date: formData.get('event_date')
        };
      } 
      else if (modalType === "funerailles") {
        table = "funerailles";
        payload = {
          nom_defunt: formData.get('nom_defunt'),
          date_funerailles: formData.get('date_funerailles'),
          heure: formData.get('heure'),
          lieu: formData.get('lieu')
        };
      }

      if (editingItem) {
        await supabase.from(table).update(payload).eq('id', editingItem.id);
        toast.success("Modifié avec succès");
      } else {
        await supabase.from(table).insert([payload]);
        toast.success("Ajouté avec succès");
      }

      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      toast.error("Erreur lors de la sauvegarde");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const openModal = (type, item = null) => {
    setModalType(type)
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const deleteItem = async (table, id) => {
    if(!confirm("Supprimer cet élément ?")) return
    await supabase.from(table).delete().eq('id', id)
    fetchData()
  }

  if (!user) return <div className="p-20 text-center font-serif text-church-800 tracking-widest animate-pulse">Chargement sécurisé...</div>

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* HEADER */}
      <header className="bg-church-900 text-white p-4 px-8 flex justify-between items-center shadow-lg">
        <h1 className="font-serif font-bold text-xl tracking-tight">Secrétariat • Sarments Forestois</h1>
        <Button variant="ghost" onClick={() => supabase.auth.signOut().then(() => router.push("/admin/login"))} className="text-white hover:bg-white/10">
          <LogOut className="mr-2 h-4 w-4" /> Déconnexion
        </Button>
      </header>

      <main className="container mx-auto mt-10 px-4 max-w-5xl">
        <Tabs defaultValue="messages">
          <TabsList className="flex overflow-x-auto justify-start mb-10 h-14 bg-white border border-slate-200 shadow-sm p-1 rounded-2xl scrollbar-hide">
            <TabsTrigger value="messages" className="rounded-xl font-bold data-[state=active]:bg-church-800 data-[state=active]:text-white!">Messages</TabsTrigger>
            <TabsTrigger value="news" className="rounded-xl font-bold data-[state=active]:bg-church-800 data-[state=active]:text-white!">Actualités</TabsTrigger>
            <TabsTrigger value="events" className="rounded-xl font-bold data-[state=active]:bg-church-800 data-[state=active]:text-white!">Agenda</TabsTrigger>
            <TabsTrigger value="intentions" className="rounded-xl font-bold data-[state=active]:bg-church-800 data-[state=active]:text-white!">Intentions</TabsTrigger>
            <TabsTrigger value="funerailles" className="rounded-xl font-bold data-[state=active]:bg-church-800 data-[state=active]:text-white!">Funérailles</TabsTrigger>
          </TabsList>

          {/* MESSAGES */}
          <TabsContent value="messages" className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-church-800">Boîte de réception</h2>
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
                <MessageSquareOff className="h-12 w-12 mb-4 opacity-20" />
                <p className="font-serif italic">Aucun nouveau message.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {messages.map(msg => (
                  <div key={msg.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p className="font-bold text-church-900">{msg.nom} <span className="text-slate-400 font-normal">({msg.email})</span></p>
                    <p className="mt-2 text-slate-600">"{msg.message}"</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ACTUALITÉS */}
          <TabsContent value="news">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-church-800">Actualités</h2>
              <Button onClick={() => openModal("news")} className="bg-church-800 text-white rounded-full h-12 px-6 font-bold">
                <Plus className="mr-2" /> Publier une news
              </Button>
            </div>
            <div className="grid gap-4">
              {news.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-4">
                    <img src={item.image_url || "https://placehold.co/100x100?text=Sans+Image"} className="w-12 h-12 rounded-lg object-cover" />
                    <p className="font-bold text-church-800">{item.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => openModal("news", item)} className="text-blue-500 hover:bg-blue-50"><Edit2 className="h-5 w-5" /></Button>
                    <Button variant="ghost" onClick={() => deleteItem('news', item.id)} className="text-red-400 hover:bg-red-50"><Trash2 className="h-5 w-5" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* AGENDA */}
          <TabsContent value="events">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-church-800">Agenda</h2>
              <Button onClick={() => openModal("event")} className="bg-church-800 text-white rounded-full h-12 px-6 font-bold">
                <Plus className="mr-2" /> Ajouter un événement
              </Button>
            </div>
            <div className="grid gap-4">
              {events.map(ev => (
                <div key={ev.id} className="bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm">
                  <p className="font-bold text-church-800">{ev.day} {ev.month} — {ev.title}</p>
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => openModal("event", ev)} className="text-blue-500 hover:bg-blue-50"><Edit2 className="h-5 w-5" /></Button>
                    <Button variant="ghost" onClick={() => deleteItem('events', ev.id)} className="text-red-400 hover:bg-red-50"><Trash2 className="h-5 w-5" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* INTENTIONS */}
          <TabsContent value="intentions" className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-church-800">Modération</h2>
            <div className="grid gap-4">
              {intentions.filter(i => !i.is_approved).map(int => (
                <div key={int.id} className="bg-white p-6 rounded-3xl border flex justify-between items-center shadow-sm">
                  <div className="max-w-xl">
                    <p className="italic font-serif text-lg text-church-800">"{int.texte}"</p>
                    <p className="text-xs text-slate-400 mt-2 font-bold">Envoyé par {int.prenom}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => supabase.from('intentions').update({is_approved: true}).eq('id', int.id).then(fetchData)} className="bg-green-600 text-white rounded-xl">Approuver</Button>
                    <Button onClick={() => deleteItem('intentions', int.id)} variant="ghost" className="text-red-500 hover:bg-red-50"><Trash2 className="h-5 w-5" /></Button>
                  </div>
                </div>
              ))}
              {intentions.filter(i => !i.is_approved).length === 0 && <p className="text-slate-400 italic text-center py-10">Aucune intention en attente.</p>}
            </div>
          </TabsContent>

          {/* FUNÉRAILLES */}
          <TabsContent value="funerailles">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-church-800">Carnet de Deuil</h2>
              <Button onClick={() => openModal("funerailles")} className="bg-church-800 text-white rounded-full h-12 px-6 font-bold">
                <Plus className="mr-2" /> Annoncer un décès
              </Button>
            </div>
            <div className="grid gap-4">
              {funerailles.map(f => (
                <div key={f.id} className="bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-4">
                    <Cross className="h-5 w-5 text-slate-300" />
                    <div>
                      <p className="font-bold text-church-800">{f.nom_defunt}</p>
                      <p className="text-xs text-slate-400">Le {new Date(f.date_funerailles).toLocaleDateString()} à {f.lieu}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => openModal("funerailles", f)} className="text-blue-500 hover:bg-blue-50"><Edit2 className="h-5 w-5" /></Button>
                    <Button variant="ghost" onClick={() => deleteItem('funerailles', f.id)} className="text-red-400 hover:bg-red-50"><Trash2 className="h-5 w-5" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* MODALE UNIQUE (ADD & EDIT) */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-white! bg-opacity-100 p-0 border-none shadow-2xl rounded-3xl max-w-lg overflow-hidden">
          <div className="p-8 bg-white">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-church-800 mb-6">
                {editingItem ? "Modifier" : "Ajouter"} {modalType === "news" ? "l'Actualité" : modalType === "event" ? "l'Événement" : "le Décès"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSave} className="space-y-4">
              {/* FORMULAIRE NEWS */}
              {modalType === "news" && (
                <>
                  <Input name="title" defaultValue={editingItem?.title} placeholder="Titre de la news" required />
                  <Textarea name="excerpt" defaultValue={editingItem?.excerpt} placeholder="Petit résumé pour la home" required />
                  <Input name="category" defaultValue={editingItem?.category} placeholder="Catégorie (ex: Communauté)" required />
                  <div className="space-y-2 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image</p>
                    <input type="file" name="image_file" accept="image/*" className="text-xs w-full" />
                    <Input name="image_url" defaultValue={editingItem?.image_url} placeholder="Ou lien URL (optionnel)" className="h-8 text-xs" />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" name="is_featured" defaultChecked={editingItem?.is_featured} id="feat" />
                    <label htmlFor="feat" className="text-sm">Mettre à la une</label>
                  </div>
                </>
              )}

              {/* FORMULAIRE AGENDA */}
              {modalType === "event" && (
                <>
                  <Input name="title" defaultValue={editingItem?.title} placeholder="Nom de l'événement" required />
                  <Input name="location" defaultValue={editingItem?.location} placeholder="Lieu et Heure" required />
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="day" defaultValue={editingItem?.day} placeholder="Jour (26)" required />
                    <Input name="month" defaultValue={editingItem?.month} placeholder="Mois (JANV)" required />
                  </div>
                  <Input name="event_date" type="date" defaultValue={editingItem?.event_date} required />
                  <Textarea name="description" defaultValue={editingItem?.description} placeholder="Description courte" />
                  <Input name="category" defaultValue={editingItem?.category} placeholder="Catégorie (ex: MESSE)" required />
                </>
              )}

              {/* FORMULAIRE FUNÉRAILLES */}
              {modalType === "funerailles" && (
                <>
                  <Input name="nom_defunt" defaultValue={editingItem?.nom_defunt} placeholder="Nom et Prénom du défunt" required />
                  <Input name="date_funerailles" type="date" defaultValue={editingItem?.date_funerailles} required />
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="heure" defaultValue={editingItem?.heure} placeholder="Heure (ex: 10h30)" required />
                    <Input name="lieu" defaultValue={editingItem?.lieu} placeholder="Lieu (ex: St-Augustin)" required />
                  </div>
                </>
              )}

              <Button type="submit" disabled={uploading} className="w-full bg-church-800 text-white! font-bold h-14 rounded-2xl text-lg shadow-lg">
                {uploading ? "Traitement..." : editingItem ? "Enregistrer les modifications" : "Publier maintenant"}
              </Button>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}