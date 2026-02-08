"use client"
import { useEffect, useState, useRef } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { 
  LogOut, Plus, Trash2, Edit2, Upload, Mail, CheckCircle, 
  MessageSquareOff, Cross, Calendar, Newspaper, Heart, 
  ChevronRight, Eye, User, Clock, Inbox, Mic2, Compass, New, FileText
} from "lucide-react"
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
  const [certificats, setCertificats] = useState([])
const [selectedCert, setSelectedCert] = useState(null)
const [isCertOpen, setIsCertOpen] = useState(false)
  
  // États pour les modales
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState("news") 
  const [editingItem, setEditingItem] = useState(null) 
  const [uploading, setUploading] = useState(false)

  // État pour la lecture des messages
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [isMessageOpen, setIsMessageOpen] = useState(false)
const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
const [itemToDelete, setItemToDelete] = useState(null)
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
    const { data: certs } = await supabase.from('demandes_certificat').select('*').order('created_at', { ascending: false })
setCertificats(certs || [])
    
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

  const triggerDelete = (table, id, label) => {
  setItemToDelete({ table, id, label })
  setIsDeleteModalOpen(true)
}

// 2. On exécute la suppression réelle
const confirmDelete = async () => {
  if (!itemToDelete) return
  
  const { table, id } = itemToDelete
  const { error } = await supabase.from(table).delete().eq('id', id)

  if (error) {
    toast.error("Erreur lors de la suppression")
  } else {
    toast.success("Élément supprimé définitivement")
    fetchData()
  }
  
  setIsDeleteModalOpen(false)
  setItemToDelete(null)
}

  // --- LOGIQUE SAUVEGARDE ---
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
          content: formData.get('content'),
          category: formData.get('category'),
          image_url: imageUrl || null,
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
      toast.error("Erreur de sauvegarde");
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
    if(!confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) return
    await supabase.from(table).delete().eq('id', id)
    fetchData()
  }

  // --- ACTIONS MESSAGES ---
  const viewMessage = (msg) => {
    setSelectedMessage(msg)
    setIsMessageOpen(true)
  }

  if (!user) return <div className="flex h-screen items-center justify-center font-serif text-church-800 italic animate-pulse">Chargement sécurisé...</div>

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      {/* HEADER AMÉLIORÉ */}
      <header className="bg-white border-b border-slate-200 p-4 px-8 flex justify-between items-center sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
            <div className="bg-church-800 p-2 rounded-lg text-white">
                <Inbox className="h-5 w-5" />
            </div>
            <h1 className="font-serif font-bold text-xl text-slate-800">Espace Secrétariat</h1>
        </div>
        <Button variant="ghost" onClick={() => supabase.auth.signOut().then(() => router.push("/admin/login"))} className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
          <LogOut className="mr-2 h-4 w-4" /> Déconnexion
        </Button>
      </header>

      <main className="container mx-auto mt-8 px-4 max-w-6xl">
        <Tabs defaultValue="messages">
          <TabsList className="flex overflow-x-auto justify-start mb-8 h-16 bg-white border border-slate-200 shadow-sm p-1.5 rounded-2xl gap-1">
            <TabsTrigger value="messages" className="rounded-xl px-6 font-bold flex gap-2 items-center data-[state=active]:bg-church-800 data-[state=active]:text-white!">
               <Mail className="h-4 w-4" /> Messages
            </TabsTrigger>
            <TabsTrigger value="news" className="rounded-xl px-6 font-bold flex gap-2 items-center data-[state=active]:bg-church-800 data-[state=active]:text-white!">
               <Newspaper className="h-4 w-4" /> Actualités
            </TabsTrigger>
            <TabsTrigger value="events" className="rounded-xl px-6 font-bold flex gap-2 items-center data-[state=active]:bg-church-800 data-[state=active]:text-white!">
               <Calendar className="h-4 w-4" /> Agenda
            </TabsTrigger>
            <TabsTrigger value="intentions" className="rounded-xl px-6 font-bold flex gap-2 items-center data-[state=active]:bg-church-800 data-[state=active]:text-white!">
               <Heart className="h-4 w-4" /> Intentions
            </TabsTrigger>
            <TabsTrigger value="funerailles" className="rounded-xl px-6 font-bold flex gap-2 items-center data-[state=active]:bg-church-800 data-[state=active]:text-white!">
               <Cross className="h-4 w-4" /> Décès
            </TabsTrigger>
            <TabsTrigger value="certs" className="rounded-xl px-6 font-bold flex gap-2 items-center data-[state=active]:bg-church-800 data-[state=active]:text-white!">
   <FileText className="h-4 w-4" /> Certificats
</TabsTrigger>
          </TabsList>

          {/* TAB : MESSAGES (INBOX STYLE) */}
          <TabsContent value="messages" className="space-y-4 outline-none">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif font-bold text-slate-800">Boîte de réception</h2>
                <span className="bg-church-50 text-church-800 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">{messages.length} messages</span>
            </div>
            
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 text-slate-400">
                <MessageSquareOff className="h-16 w-16 mb-4 opacity-10" />
                <p className="font-serif italic text-lg">Votre boîte est vide.</p>
              </div>
            ) : (
              <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden divide-y divide-slate-100">
                {messages.map(msg => (
                  <div 
                    key={msg.id} 
                    onClick={() => viewMessage(msg)}
                    className="flex items-center gap-4 p-5 hover:bg-slate-50 cursor-pointer transition-colors group"
                  >
                    <div className="h-10 w-10 rounded-full bg-church-50 flex items-center justify-center text-church-800 font-bold shrink-0">
                      {msg.nom[0].toUpperCase()}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                        <p className="font-bold text-slate-900 truncate">{msg.nom}</p>
                        <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap">
                            {new Date(msg.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 truncate italic">"{msg.message}"</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-church-800 transition-all group-hover:translate-x-1" />
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* TAB : ACTUALITÉS (GRID STYLE) */}
          <TabsContent value="news" className="outline-none">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-slate-800">Dernières Actualités</h2>
              <Button onClick={() => openModal("news")} className="bg-church-800 text-white! rounded-2xl h-12 px-6 font-bold shadow-lg">
                <Plus className="mr-2" /> Créer une news
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {news.map(item => (
                <div key={item.id} className="bg-white p-5 rounded-2xl flex items-center justify-between border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-4 min-w-0">
                    <img 
                        src={(item.image_url && item.image_url !== "") ? item.image_url : "https://placehold.co/100x100?text=News"} 
                        className="w-14 h-14 rounded-xl object-cover shrink-0" 
                        alt=""
                    />
                    <div className="truncate">
                      <p className="font-bold text-slate-800 truncate">{item.title}</p>
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">{item.category}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openModal("news", item)} className="text-slate-400 hover:text-church-800"><Edit2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => triggerDelete('news', item.id, item.title)}  className="text-slate-400 hover:text-red-500"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* TAB : AGENDA (LIST STYLE) */}
          <TabsContent value="events" className="outline-none">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-slate-800">Agenda de l'Unité</h2>
              <Button onClick={() => openModal("event")} className="bg-church-800 text-white! rounded-2xl h-12 px-6 font-bold">
                <Plus className="mr-2" /> Ajouter un événement
              </Button>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100 shadow-sm">
              {events.map(ev => (
                <div key={ev.id} className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="bg-church-50 text-church-800 h-14 w-14 rounded-xl flex flex-col items-center justify-center font-black leading-none shrink-0 border border-church-100">
                        <span className="text-lg">{ev.day}</span>
                        <span className="text-[9px] uppercase">{ev.month}</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-lg">{ev.title}</p>
                      <p className="text-sm text-slate-400 flex items-center gap-1"><Clock className="h-3 w-3" /> {ev.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openModal("event", ev)} className="text-slate-400 hover:text-church-800"><Edit2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => triggerDelete('events', ev.id, ev.title)} className="text-slate-400 hover:text-red-500"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* TAB : MODÉRATION INTENTIONS */}
          <TabsContent value="intentions" className="space-y-6 outline-none">
            <h2 className="text-2xl font-serif font-bold text-slate-800 italic">Intentions en attente de validation</h2>
            <div className="grid gap-4">
              {intentions.filter(i => !i.is_approved).map(int => (
                <div key={int.id} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm relative group overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-church-50 -mr-16 -mt-16 rounded-full opacity-50"></div>
                  <p className="font-serif italic text-xl text-slate-700 leading-relaxed relative z-10">"{int.texte}"</p>
                  <div className="mt-6 flex justify-between items-center relative z-10 pt-6 border-t border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Envoyé par {int.prenom}</span>
                    <div className="flex gap-2">
                      <Button onClick={() => supabase.from('intentions').update({is_approved: true}).eq('id', int.id).then(fetchData)} className="bg-green-600 text-white! rounded-xl font-bold h-10 px-6">Approuver</Button>
                      <Button onClick={() => triggerDelete('intentions', int.id, int.texte)} variant="ghost" className="text-slate-300 hover:text-red-500"><Trash2 className="h-5 w-5" /></Button>
                    </div>
                  </div>
                </div>
              ))}
              {intentions.filter(i => !i.is_approved).length === 0 && <p className="text-slate-400 text-center py-20 italic">Rien à modérer pour l'instant.</p>}
            </div>
          </TabsContent>

          {/* TAB : FUNÉRAILLES */}
          <TabsContent value="funerailles" className="outline-none">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-serif font-bold text-slate-800">Annonces de décès</h2>
              <Button onClick={() => openModal("funerailles")} className="bg-church-800 text-white! rounded-2xl h-12 px-6 font-bold shadow-lg">
                <Plus className="mr-2" /> Signaler un décès
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {funerailles.map(f => (
                <div key={f.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm relative group">
                  <div className="bg-slate-50 p-4 rounded-2xl mb-4 inline-block"><Cross className="h-6 w-6 text-slate-300" /></div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{f.nom_defunt}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">
                     Célébration le {new Date(f.date_funerailles).toLocaleDateString()} <br /> 
                     à <strong>{f.heure}</strong> — Église {f.lieu}
                  </p>
                  <div className="flex justify-end gap-1 border-t border-slate-50 pt-4">
                    <Button variant="ghost" size="icon" onClick={() => openModal("funerailles", f)} className="text-slate-300 hover:text-church-800"><Edit2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => triggerDelete('funerailles', f.id, f.nom_defunt)} className="text-slate-300 hover:text-red-500"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="certs" className="space-y-6 outline-none">
    <h2 className="text-2xl font-serif font-bold text-slate-800">Demandes de Certificats</h2>
    <div className="grid gap-4">
        {certificats.map(c => (
            <div key={c.id} className={`bg-white p-6 rounded-3xl border shadow-sm flex justify-between items-center ${c.est_traite ? 'opacity-50 grayscale' : 'border-slate-200'}`}>
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`h-2 w-2 rounded-full ${c.est_traite ? 'bg-slate-400' : 'bg-green-500 animate-pulse'}`}></span>
                        <p className="font-bold text-slate-900">{c.prenom} {c.nom}</p>
                    </div>
                    <p className="text-xs text-slate-400">Pour : <span className="text-church-600 font-bold">{c.motif}</span></p>
                    <p className="text-[10px] text-slate-300 mt-1 uppercase">Demande reçue le {new Date(c.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
 <Button 
    variant="outline"
    onClick={() => {
        setSelectedCert(c);
        setIsCertOpen(true);
    }}
    className="rounded-xl h-10 border-slate-200"
>
    Détails
</Button>
                    {!c.est_traite && (
                        <Button 
                            onClick={() => supabase.from('demandes_certificat').update({est_traite: true}).eq('id', c.id).then(fetchData)}
                            className="bg-church-800 text-white! rounded-xl h-10"
                        >Marquer comme fait</Button>
                    )}
                    <Button variant="ghost" onClick={() => triggerDelete('demandes_certificat', c.id, `Demande de ${c.nom}`)} className="text-red-400"><Trash2 className="h-5 w-5" /></Button>
                </div>
            </div>
        ))}
        {certificats.length === 0 && <p className="text-center py-20 text-slate-400 italic">Aucune demande reçue.</p>}
    </div>
</TabsContent>
        </Tabs>
      </main>

{/* --- MODALE DE LECTURE MESSAGE CORRIGÉE --- */}
<Dialog open={isMessageOpen} onOpenChange={setIsMessageOpen}>
  <DialogContent className="bg-white! rounded-[2.5rem] max-w-2xl p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col">
    {/* Conteneur défilable */}
    <div className="overflow-y-auto p-8 md:p-12 custom-scrollbar">
      <DialogHeader className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-16 w-16 rounded-3xl bg-church-50 flex items-center justify-center text-church-800 font-black text-2xl">
            {selectedMessage?.nom?.[0].toUpperCase()}
          </div>
          <div>
             <DialogTitle className="text-3xl font-serif font-bold text-slate-900">{selectedMessage?.nom}</DialogTitle>
             <p className="text-church-600 font-bold flex items-center gap-1 mt-1 text-sm">
                <Mail className="h-3 w-3" /> {selectedMessage?.email}
             </p>
          </div>
        </div>
        <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-300 flex items-center gap-2 border-y border-slate-50 py-3">
           <Clock className="h-3 w-3" /> Reçu le {new Date(selectedMessage?.created_at).toLocaleString()}
        </div>
      </DialogHeader>

      <div className="bg-slate-50 p-8 rounded-[2rem] text-lg text-slate-700 leading-relaxed italic border border-slate-100">
         {selectedMessage?.message}
      </div>

      <div className="mt-8 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setIsMessageOpen(false)} className="rounded-xl px-8 h-12 font-bold text-slate-400">Fermer</Button>
          <Button 
              onClick={() => triggerDelete('messages', selectedMessage.id, `Message de ${selectedMessage.nom}`)}  
              className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl px-8 h-12 font-bold transition-all"
          >
              <Trash2 className="mr-2 h-4 w-4" /> Supprimer
          </Button>
      </div>
    </div>
  </DialogContent>
</Dialog>

      {/* --- MODALE UNIQUE CRUD (ADD & EDIT) --- */}
<Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
  <DialogContent className="bg-white! p-0 border-none shadow-2xl rounded-[2.5rem] max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
    {/* Conteneur défilable */}
    <div className="p-10 bg-white overflow-y-auto custom-scrollbar">
      <DialogHeader className="mb-8">
        <DialogTitle className="font-serif text-3xl text-church-800">
          {editingItem ? "Mise à jour" : "Nouveau contenu"}
        </DialogTitle>
      </DialogHeader>

            <form onSubmit={handleSave} className="space-y-5 pb-4">
              {modalType === "news" && (
                <>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400 px-1 tracking-widest">Titre de la news</label><Input name="title" defaultValue={editingItem?.title} required className="rounded-xl h-12" /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400 px-1 tracking-widest">Résumé home page</label><Textarea name="excerpt" defaultValue={editingItem?.excerpt} required className="h-20 rounded-xl" /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400 px-1 tracking-widest">Contenu complet</label><Textarea name="content" defaultValue={editingItem?.content} required className="min-h-[200px] rounded-xl text-base" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400 px-1 tracking-widest">Catégorie</label><Input name="category" defaultValue={editingItem?.category} required className="rounded-xl h-12" /></div>
                    <div className="flex items-center gap-2 pt-4"><input type="checkbox" name="is_featured" defaultChecked={editingItem?.is_featured} id="feat" className="h-5 w-5 rounded-md" /><label htmlFor="feat" className="font-bold text-sm text-slate-700">À la une</label></div>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Image de l'article</p>
                    <input type="file" name="image_file" accept="image/*" className="text-xs w-full file:bg-white file:border file:border-slate-200 file:rounded-lg file:px-4 file:py-2 file:mr-4" />
                    <Input name="image_url" defaultValue={editingItem?.image_url} placeholder="Ou coller une URL ici" className="h-10 text-xs bg-white" />
                  </div>
                </>
              )}

              {modalType === "event" && (
                <>
                  <Input name="title" defaultValue={editingItem?.title} placeholder="Nom de l'événement" required className="h-12 rounded-xl" />
                  <Input name="location" defaultValue={editingItem?.location} placeholder="Lieu et Heure" required className="h-12 rounded-xl" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="day" defaultValue={editingItem?.day} placeholder="Jour (26)" required />
                    <Input name="month" defaultValue={editingItem?.month} placeholder="Mois (JANV)" required />
                  </div>
                  <Input name="event_date" type="date" defaultValue={editingItem?.event_date} required className="h-12 rounded-xl" />
                  <Textarea name="description" defaultValue={editingItem?.description} placeholder="Description courte" className="rounded-xl" />
                  <Input name="category" defaultValue={editingItem?.category} placeholder="Catégorie (ex: MESSE)" required className="h-12 rounded-xl" />
                </>
              )}

              {modalType === "funerailles" && (
                <>
                  <Input name="nom_defunt" defaultValue={editingItem?.nom_defunt} placeholder="Nom du défunt" required className="h-12 rounded-xl" />
                  <Input name="date_funerailles" type="date" defaultValue={editingItem?.date_funerailles} required className="h-12 rounded-xl" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="heure" defaultValue={editingItem?.heure} placeholder="Heure (ex: 10h30)" required />
                    <Input name="lieu" defaultValue={editingItem?.lieu} placeholder="Lieu (ex: St-Augustin)" required />
                  </div>
                </>
              )}

             <Button type="submit" disabled={uploading} className="w-full bg-church-800 text-white! font-bold h-16 rounded-2xl text-lg shadow-xl hover:scale-[1.02] transition-all mt-4">
          {uploading ? "Traitement..." : "Enregistrer les modifications"}
        </Button>
      </form>
    </div>
  </DialogContent>
</Dialog>

{/* --- MODALE DE CONFIRMATION DE SUPPRESSION (CUSTOM) --- */}
<Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
  <DialogContent className="bg-white! rounded-[2.5rem] max-w-sm p-0 overflow-hidden border-none shadow-3xl">
    <div className="p-8 text-center">
      <div className="bg-red-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-red-500">
        <Trash2 className="h-10 w-10" />
      </div>
      
      <DialogTitle className="text-2xl font-serif font-bold text-slate-900 mb-2">
        Êtes-vous sûr ?
      </DialogTitle>
      
      <p className="text-slate-500 text-sm leading-relaxed mb-8">
        Cette action est irréversible. Vous allez supprimer définitivement : <br />
        <span className="font-bold text-slate-800">"{itemToDelete?.label}"</span>
      </p>

      <div className="flex flex-col gap-3">
        <Button 
          onClick={confirmDelete}
          className="w-full bg-red-500 text-white! font-bold h-14 rounded-2xl shadow-lg hover:bg-red-600 transition-all"
        >
          Oui, supprimer
        </Button>
        <Button 
          variant="ghost" 
          onClick={() => setIsDeleteModalOpen(false)}
          className="w-full text-slate-400 font-bold h-12 rounded-xl"
        >
          Annuler
        </Button>
      </div>
    </div>
  </DialogContent>
</Dialog>
{/* --- MODALE DÉTAILS CERTIFICAT (STRUCTURE PRO) --- */}
<Dialog open={isCertOpen} onOpenChange={setIsCertOpen}>
  <DialogContent className="bg-white! rounded-[2.5rem] max-w-2xl p-0 overflow-hidden border-none shadow-3xl max-h-[90vh] flex flex-col">
    <div className="overflow-y-auto p-8 md:p-12 custom-scrollbar">
      <DialogHeader className="mb-8 text-left">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-16 w-16 rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 font-black text-2xl">
            {selectedCert?.nom?.[0].toUpperCase()}
          </div>
          <div>
            <DialogTitle className="text-3xl font-serif font-bold text-slate-900">
              {selectedCert?.prenom} {selectedCert?.nom}
            </DialogTitle>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mt-1">Demande de Certificat de Baptême</p>
          </div>
        </div>
      </DialogHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* SECTION IDENTITÉ */}
        <div className="space-y-6">
          <SectionTitle label="Identité & Contact" />
          <InfoLabel label="Date de naissance" value={selectedCert?.date_naissance ? new Date(selectedCert.date_naissance).toLocaleDateString('fr-FR') : "Non précisée"} />
          <InfoLabel label="Email" value={selectedCert?.email} isLink href={`mailto:${selectedCert?.email}`} />
          <InfoLabel label="Téléphone" value={selectedCert?.telephone} isLink href={`tel:${selectedCert?.telephone}`} />
        </div>

        {/* SECTION PARENTS */}
        <div className="space-y-6">
          <SectionTitle label="Parents" />
          <InfoLabel label="Nom du Père" value={selectedCert?.nom_pere} />
          <InfoLabel label="Nom de la Mère" value={selectedCert?.nom_mere} />
        </div>

        {/* SECTION BAPTÊME */}
        <div className="md:col-span-2 bg-slate-50 p-6 rounded-3xl space-y-6 border border-slate-100">
          <SectionTitle label="Informations sur le Baptême" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoLabel label="Église" value={selectedCert?.eglise_bapteme} />
            <InfoLabel label="Date (approximative)" value={selectedCert?.date_bapteme ? new Date(selectedCert.date_bapteme).toLocaleDateString('fr-FR') : "Inconnue"} />
            <div className="md:col-span-2">
              <InfoLabel label="Adresse au moment du baptême" value={selectedCert?.adresse_moment_bapteme} />
            </div>
          </div>
        </div>

        {/* SECTION ENVOI & MOTIF */}
        <div className="md:col-span-2 space-y-6">
          <SectionTitle label="Traitement de la demande" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoLabel label="Motif de la demande" value={selectedCert?.motif} highlight />
            <InfoLabel label="Adresse d'envoi" value={selectedCert?.adresse_envoi} />
          </div>
          {selectedCert?.remarques && (
             <div className="mt-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <p className="text-[10px] font-black text-amber-600 uppercase mb-2">Remarques éventuelles</p>
                <p className="text-slate-600 italic">"{selectedCert.remarques}"</p>
             </div>
          )}
        </div>
      </div>

      <div className="mt-12 flex justify-end gap-3 pt-6 border-t border-slate-100">
        <Button variant="ghost" onClick={() => setIsCertOpen(false)} className="rounded-xl px-8 h-12 font-bold text-slate-400">Fermer</Button>
        <Button 
          onClick={() => triggerDelete('demandes_certificat', selectedCert.id, `Demande de ${selectedCert.nom}`)}
          className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl px-8 h-12 font-bold transition-all"
        >
          Supprimer
        </Button>
      </div>
    </div>
  </DialogContent>
</Dialog>
    </div>
  )
}

function SectionTitle({ label }) {
  return (
    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-church-600 border-b border-church-100 pb-2 mb-4">
      {label}
    </h4>
  )
}

function InfoLabel({ label, value, isLink, href, highlight }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      {isLink ? (
        <a href={href} className="text-church-800 font-bold hover:underline block truncate">{value || "—"}</a>
      ) : (
        <p className={`font-medium ${highlight ? 'text-church-800 font-bold' : 'text-slate-700'}`}>
          {value || "—"}
        </p>
      )}
    </div>
  )
}