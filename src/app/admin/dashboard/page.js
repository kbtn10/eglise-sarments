"use client"
import { useEffect, useRef, useState } from "react"
import { supabaseBrowser as supabase } from "@/lib/supabase-browser"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import CatecheseAdmin, { registrationApi } from "@/components/CatecheseAdmin"
import { markMessageRead } from "@/lib/message-read.mjs"
import {
  LogOut, Plus, Trash2, Edit2, Upload, Mail, MessageSquareOff,
  Cross, Calendar, Newspaper, Heart, Clock, Inbox, FileText,
  Menu, Check
} from "lucide-react"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog"

const SECTIONS = [
  { id: "messages", label: "Messages", icon: Inbox },
  { id: "news", label: "Actualités", icon: Newspaper },
  { id: "events", label: "Agenda", icon: Calendar },
  { id: "feuilles", label: "Feuilles", icon: FileText },
  { id: "intentions", label: "Intentions", icon: Heart },
  { id: "funerailles", label: "Décès", icon: Cross },
  { id: "certs", label: "Certificats", icon: FileText },
  { id: "catechese", label: "Inscriptions catéchèse", icon: FileText },
]

const inputClass =
  "h-11 border-[#E2E8F0] rounded-lg px-4 bg-white text-[#1E293B] focus-visible:border-[#3B82F6] focus-visible:ring-[3px] focus-visible:ring-[#3B82F6]/20"
const textareaClass =
  "border-[#E2E8F0] rounded-lg px-4 py-3 bg-white text-[#1E293B] focus-visible:border-[#3B82F6] focus-visible:ring-[3px] focus-visible:ring-[#3B82F6]/20"

export default function AdminDashboard() {
  const router = useRouter()

  // --- AUTH & DATA ---
  const [user, setUser] = useState(null)
  const [messages, setMessages] = useState([])
  const pendingReads = useRef(new Set())
  const [news, setNews] = useState([])
  const [events, setEvents] = useState([])
  const [intentions, setIntentions] = useState([])
  const [funerailles, setFunerailles] = useState([])
  const [certificats, setCertificats] = useState([])
  const [feuilles, setFeuilles] = useState([])
  const [catecheseUnread, setCatecheseUnread] = useState(null)

  // --- UI STATE ---
  const [activeSection, setActiveSection] = useState("messages")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // --- MODALS ---
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState("news")
  const [editingItem, setEditingItem] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [selectedFileName, setSelectedFileName] = useState(null)

  const [selectedMessage, setSelectedMessage] = useState(null)
  const [isMessageOpen, setIsMessageOpen] = useState(false)

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [itemToDelete, setItemToDelete] = useState(null)

  const [selectedCert, setSelectedCert] = useState(null)
  const [isCertOpen, setIsCertOpen] = useState(false)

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

  useEffect(() => {
    if (!user) return
    let cancelled = false
    const refresh = async () => {
      try {
        const result = await (await registrationApi()).json()
        if (!cancelled) setCatecheseUnread(result.unread)
      } catch { if (!cancelled) setCatecheseUnread(null) }
    }
    refresh()
    const timer = setInterval(refresh, 60000)
    return () => { cancelled = true; clearInterval(timer) }
  }, [user])

  const fetchData = async () => {
    const { data: msg } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    const { data: nw } = await supabase.from('news').select('*').order('created_at', { ascending: false })
    const { data: ev } = await supabase.from('events').select('*').order('event_date', { ascending: true })
    const { data: intent } = await supabase.from('intentions').select('*').order('created_at', { ascending: false })
    const { data: funs } = await supabase.from('funerailles').select('*').order('date_funerailles', { ascending: true })
    const { data: certs } = await supabase.from('demandes_certificat').select('*').order('created_at', { ascending: false })
    const { data: feuil } = await supabase.from('feuilles').select('*').order('date_semaine', { ascending: false })

    setMessages(msg || [])
    setNews(nw || [])
    setEvents(ev || [])
    setIntentions(intent || [])
    setFunerailles(funs || [])
    setCertificats(certs || [])
    setFeuilles(feuil || [])
  }

  // --- IMAGE UPLOAD ---
  async function uploadImage(file) {
    if (!file) return null
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const { error } = await supabase.storage.from('images').upload(fileName, file)
    if (error) throw error
    const { data: { publicUrl } } = supabase.storage.from('images').getPublicUrl(fileName)
    return publicUrl
  }

  // --- DELETE FLOW ---
  const triggerDelete = (table, id, label) => {
    setItemToDelete({ table, id, label })
    setIsDeleteModalOpen(true)
  }
  const confirmDelete = async () => {
    if (!itemToDelete) return
    const { table, id } = itemToDelete
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) toast.error("Erreur lors de la suppression")
    else {
      toast.success("Élément supprimé définitivement")
      fetchData()
    }
    setIsDeleteModalOpen(false)
    setItemToDelete(null)
    if (isMessageOpen) setIsMessageOpen(false)
    if (isCertOpen) setIsCertOpen(false)
  }

  // --- SAVE FLOW ---
  const handleSave = async (e) => {
    e.preventDefault()
    setUploading(true)
    const formData = new FormData(e.target)
    try {
      let payload = {}
      let table = ""

      if (modalType === "news") {
        table = "news"
        let imageUrl = formData.get('image_url')
        const imageFile = formData.get('image_file')
        if (imageFile && imageFile.size > 0) {
          imageUrl = await uploadImage(imageFile)
        }
        payload = {
          title: formData.get('title'),
          excerpt: formData.get('excerpt'),
          content: formData.get('content'),
          category: formData.get('category'),
          image_url: imageUrl || null,
          is_featured: formData.get('is_featured') === 'on'
        }
      } else if (modalType === "event") {
        table = "events"
        payload = {
          title: formData.get('title'),
          description: formData.get('description'),
          category: formData.get('category'),
          location: formData.get('location'),
          day: formData.get('day'),
          month: formData.get('month'),
          event_date: formData.get('event_date')
        }
      } else if (modalType === "funerailles") {
        table = "funerailles"
        payload = {
          nom_defunt: formData.get('nom_defunt'),
          date_funerailles: formData.get('date_funerailles'),
          heure: formData.get('heure'),
          lieu: formData.get('lieu')
        }
      } else if (modalType === "feuille") {
        table = "feuilles"
        // La feuille est une photo ou un PDF : le fichier est obligatoire à la
        // création, et optionnel en modification (on garde alors l'existant).
        let fileUrl = editingItem?.file_url || null
        const file = formData.get('feuille_file')
        if (file && file.size > 0) {
          fileUrl = await uploadImage(file)
        }
        if (!fileUrl) {
          toast.error("Merci de choisir un fichier (photo ou PDF).")
          setUploading(false)
          return
        }
        payload = {
          titre: formData.get('titre'),
          date_semaine: formData.get('date_semaine'),
          file_url: fileUrl,
        }
      }

      if (editingItem) {
        await supabase.from(table).update(payload).eq('id', editingItem.id)
        toast.success("Modifié avec succès")
      } else {
        await supabase.from(table).insert([payload])
        toast.success("Ajouté avec succès")
      }
      setIsModalOpen(false)
      fetchData()
    } catch (err) {
      toast.error("Erreur de sauvegarde")
    } finally {
      setUploading(false)
    }
  }

  const openModal = (type, item = null) => {
    setModalType(type)
    setEditingItem(item)
    setSelectedFileName(null)
    setIsModalOpen(true)
  }

  const viewMessage = async (msg) => {
    setSelectedMessage(msg)
    setIsMessageOpen(true)
    if (msg.lu_at || pendingReads.current.has(msg.id)) return
    pendingReads.current.add(msg.id)
    const update = (message) => {
      setMessages(current => current.map(m => m.id === message.id ? {...m, lu_at:message.lu_at} : m))
      setSelectedMessage(current => current?.id === message.id ? {...current,lu_at:message.lu_at} : current)
    }
    try {
      await markMessageRead(supabase, msg, update, update)
    } catch {
      toast.error("Le statut lu n’a pas pu être enregistré. Rouvrez le message pour réessayer.")
    } finally {
      pendingReads.current.delete(msg.id)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/admin/login")
  }

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
  }

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="text-[#64748B] animate-pulse">Chargement sécurisé...</div>
      </div>
    )
  }

  const activeLabel = SECTIONS.find(s => s.id === activeSection)?.label || ""
  const userInitial = (user.email?.[0] || "?").toUpperCase()
  const userName = user.email?.split('@')[0] || "Admin"

  const NavItem = ({ section }) => {
    const Icon = section.icon
    const isActive = activeSection === section.id
    return (
      <button
        onClick={() => handleNavigate(section.id)}
        className={
          "w-full flex items-center gap-3 py-3 text-sm font-medium transition-colors duration-200 border-l-[3px] " +
          (isActive
            ? "bg-[#1E293B] text-white border-[#3B82F6] pl-[17px] pr-5"
            : "text-[#94A3B8] hover:bg-[#1E293B] hover:text-white border-transparent pl-[17px] pr-5")
        }
      >
        <Icon className="h-4 w-4" />
        {section.label}
        {section.id === "catechese" && catecheseUnread > 0 && <span aria-label={`${catecheseUnread} nouvelle(s) inscription(s)`} className="ml-auto rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">{catecheseUnread}</span>}
      </button>
    )
  }

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#0F172A] text-white">
      <div className="bg-[#1E293B] px-5 py-5 flex items-center gap-3">
        <div className="bg-[#3B82F6] p-2 rounded-lg text-white shrink-0">
          <Inbox className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">Espace Secrétariat</p>
          <p className="text-[11px] text-[#94A3B8] truncate">Sarments Forestois</p>
        </div>
      </div>
      <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
        {SECTIONS.map(s => <NavItem key={s.id} section={s} />)}
      </nav>
      <div className="border-t border-[#334155] p-3">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#94A3B8] hover:bg-[#1E293B] hover:text-white rounded-lg transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* === SIDEBAR DESKTOP === */}
      <aside className="hidden md:block fixed inset-y-0 left-0 w-[260px] z-40">
        {SidebarContent}
      </aside>

      {/* === SIDEBAR MOBILE === */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40 animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside
        className={
          "md:hidden fixed inset-y-0 left-0 w-[260px] z-50 transition-transform duration-200 " +
          (mobileMenuOpen ? "translate-x-0" : "-translate-x-full")
        }
      >
        {SidebarContent}
      </aside>

      {/* === MAIN === */}
      <div className="md:ml-[260px] flex flex-col min-h-screen">
        <header className="sticky top-0 h-16 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-4 md:px-8 z-30">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 -ml-2 text-[#64748B] hover:text-[#1E293B] transition-colors"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-2xl font-semibold text-[#1E293B]">{activeLabel}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-[#1E293B] leading-tight">{userName}</p>
              <p className="text-xs text-[#64748B] leading-tight">Admin</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-sm font-semibold">
              {userInitial}
            </div>
          </div>
        </header>

        <main key={activeSection} className="p-4 md:p-8 flex-1 animate-in fade-in duration-300">
          {activeSection === "catechese" && <CatecheseAdmin onUnread={setCatecheseUnread} />}
          {activeSection === "messages" && (
            <MessagesSection messages={messages} onView={viewMessage} />
          )}
          {activeSection === "news" && (
            <NewsSection
              news={news}
              onCreate={() => openModal("news")}
              onEdit={(item) => openModal("news", item)}
              onDelete={(item) => triggerDelete('news', item.id, item.title)}
            />
          )}
          {activeSection === "events" && (
            <EventsSection
              events={events}
              onCreate={() => openModal("event")}
              onEdit={(item) => openModal("event", item)}
              onDelete={(item) => triggerDelete('events', item.id, item.title)}
            />
          )}
          {activeSection === "feuilles" && (
            <FeuillesSection
              feuilles={feuilles}
              onCreate={() => openModal("feuille")}
              onEdit={(item) => openModal("feuille", item)}
              onDelete={(item) => triggerDelete('feuilles', item.id, item.titre)}
            />
          )}
          {activeSection === "intentions" && (
            <IntentionsSection
              intentions={intentions}
              onApprove={async (id) => {
                await supabase.from('intentions').update({ is_approved: true }).eq('id', id)
                fetchData()
              }}
              onDelete={(item) => triggerDelete('intentions', item.id, item.texte)}
            />
          )}
          {activeSection === "funerailles" && (
            <FuneraillesSection
              funerailles={funerailles}
              onCreate={() => openModal("funerailles")}
              onEdit={(item) => openModal("funerailles", item)}
              onDelete={(item) => triggerDelete('funerailles', item.id, item.nom_defunt)}
            />
          )}
          {activeSection === "certs" && (
            <CertsSection
              certificats={certificats}
              onView={(c) => { setSelectedCert(c); setIsCertOpen(true) }}
              onMarkDone={async (id) => {
                await supabase.from('demandes_certificat').update({ est_traite: true }).eq('id', id)
                fetchData()
              }}
              onDelete={(c) => triggerDelete('demandes_certificat', c.id, `Demande de ${c.nom}`)}
            />
          )}
        </main>
      </div>

      {/* === MODAL: VIEW MESSAGE === */}
      <Dialog open={isMessageOpen} onOpenChange={setIsMessageOpen}>
        <DialogContent className="bg-white rounded-xl max-w-2xl p-0 overflow-hidden border-none max-h-[90vh] flex flex-col">
          <div className="overflow-y-auto p-8 custom-scrollbar">
            <DialogHeader className="mb-6">
              <div className="flex items-center gap-4 text-left">
                <div className="h-12 w-12 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-lg font-semibold shrink-0">
                  {selectedMessage?.nom?.[0]?.toUpperCase() || "?"}
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-xl font-semibold text-[#1E293B] truncate">
                    {selectedMessage?.nom}
                  </DialogTitle>
                  <p className="text-sm text-[#64748B] flex items-center gap-1.5 mt-0.5 truncate">
                    <Mail className="h-3.5 w-3.5 shrink-0" /> {selectedMessage?.email}
                  </p>
                </div>
              </div>
            </DialogHeader>
            <div className="text-xs text-[#94A3B8] flex items-center gap-1.5 border-y border-[#E2E8F0] py-2.5 mb-6">
              <Clock className="h-3 w-3" /> Reçu le {selectedMessage?.created_at && new Date(selectedMessage.created_at).toLocaleString()}
            </div>
            <div className="bg-[#F8FAFC] p-6 rounded-xl text-[#1E293B] leading-relaxed border border-[#E2E8F0] whitespace-pre-wrap">
              {selectedMessage?.message}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setIsMessageOpen(false)}
                className="bg-transparent border border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9] rounded-lg px-5 h-11 font-medium transition-colors"
              >
                Fermer
              </button>
              <button
                onClick={() => triggerDelete('messages', selectedMessage.id, `Message de ${selectedMessage.nom}`)}
                className="bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-lg px-5 h-11 font-medium transition-colors inline-flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" /> Supprimer
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* === MODAL: CREATE/EDIT === */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-white rounded-xl max-w-xl p-0 border-none overflow-hidden max-h-[90vh] flex flex-col">
          <div className="overflow-y-auto p-8 custom-scrollbar">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-xl font-semibold text-[#1E293B] text-left">
                {editingItem ? "Modifier" : "Nouveau contenu"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSave} className="space-y-5">
              {modalType === "news" && (
                <>
                  <FormField label="Titre">
                    <Input name="title" defaultValue={editingItem?.title} required className={inputClass} />
                  </FormField>
                  <FormField label="Résumé">
                    <Textarea name="excerpt" defaultValue={editingItem?.excerpt} required className={`min-h-[80px] ${textareaClass}`} />
                  </FormField>
                  <FormField label="Contenu complet">
                    <Textarea name="content" defaultValue={editingItem?.content} required className={`min-h-[160px] ${textareaClass}`} />
                  </FormField>
                  <div className="grid grid-cols-2 gap-4 items-end">
                    <FormField label="Catégorie">
                      <Input name="category" defaultValue={editingItem?.category} required className={inputClass} />
                    </FormField>
                    <div className="flex items-center gap-2 h-11">
                      <input
                        type="checkbox"
                        name="is_featured"
                        defaultChecked={editingItem?.is_featured}
                        id="feat"
                        className="h-4 w-4 rounded accent-[#3B82F6]"
                      />
                      <label htmlFor="feat" className="text-sm font-medium text-[#475569]">À la une</label>
                    </div>
                  </div>
                  <FormField label="Image de l'article">
                    <label
                      htmlFor="news-image-upload"
                      className="block cursor-pointer border-2 border-dashed border-[#CBD5E1] hover:border-[#3B82F6] rounded-xl bg-[#F8FAFC] p-6 text-center transition-colors"
                    >
                      <Upload className="h-6 w-6 mx-auto mb-2 text-[#64748B]" />
                      <p className="text-sm text-[#64748B]">
                        {selectedFileName || "Cliquer ou glisser une image"}
                      </p>
                    </label>
                    <input
                      id="news-image-upload"
                      type="file"
                      name="image_file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => setSelectedFileName(e.target.files?.[0]?.name || null)}
                    />
                    <Input
                      name="image_url"
                      defaultValue={editingItem?.image_url}
                      placeholder="Ou coller une URL d'image"
                      className={`${inputClass} mt-3 text-sm`}
                    />
                  </FormField>
                </>
              )}

              {modalType === "event" && (
                <>
                  <FormField label="Nom de l'événement">
                    <Input name="title" defaultValue={editingItem?.title} required className={inputClass} />
                  </FormField>
                  <FormField label="Lieu et heure">
                    <Input name="location" defaultValue={editingItem?.location} required className={inputClass} />
                  </FormField>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Jour">
                      <Input name="day" defaultValue={editingItem?.day} placeholder="26" required className={inputClass} />
                    </FormField>
                    <FormField label="Mois">
                      <Input name="month" defaultValue={editingItem?.month} placeholder="JANV" required className={inputClass} />
                    </FormField>
                  </div>
                  <FormField label="Date">
                    <Input name="event_date" type="date" defaultValue={editingItem?.event_date} required className={inputClass} />
                  </FormField>
                  <FormField label="Description">
                    <Textarea name="description" defaultValue={editingItem?.description} className={`min-h-[100px] ${textareaClass}`} />
                  </FormField>
                  <FormField label="Catégorie">
                    <Input name="category" defaultValue={editingItem?.category} placeholder="MESSE" required className={inputClass} />
                  </FormField>
                </>
              )}

              {modalType === "funerailles" && (
                <>
                  <FormField label="Nom du défunt">
                    <Input name="nom_defunt" defaultValue={editingItem?.nom_defunt} required className={inputClass} />
                  </FormField>
                  <FormField label="Date des funérailles">
                    <Input name="date_funerailles" type="date" defaultValue={editingItem?.date_funerailles} required className={inputClass} />
                  </FormField>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Heure">
                      <Input name="heure" defaultValue={editingItem?.heure} placeholder="10h30" required className={inputClass} />
                    </FormField>
                    <FormField label="Lieu">
                      <Input name="lieu" defaultValue={editingItem?.lieu} placeholder="St-Augustin" required className={inputClass} />
                    </FormField>
                  </div>
                </>
              )}

              {modalType === "feuille" && (
                <>
                  <FormField label="Titre">
                    <Input name="titre" defaultValue={editingItem?.titre} placeholder="Feuille de semaine" required className={inputClass} />
                  </FormField>
                  <FormField label="Semaine du">
                    <Input name="date_semaine" type="date" defaultValue={editingItem?.date_semaine} required className={inputClass} />
                  </FormField>
                  <FormField label="Fichier (photo ou PDF)">
                    <label
                      htmlFor="feuille-upload"
                      className="block cursor-pointer border-2 border-dashed border-[#CBD5E1] hover:border-[#3B82F6] rounded-xl bg-[#F8FAFC] p-6 text-center transition-colors"
                    >
                      <Upload className="h-6 w-6 mx-auto mb-2 text-[#64748B]" />
                      <p className="text-sm text-[#64748B]">
                        {selectedFileName || "Cliquer ou glisser la feuille (JPG, PNG ou PDF)"}
                      </p>
                    </label>
                    <input
                      id="feuille-upload"
                      type="file"
                      name="feuille_file"
                      accept="image/*,application/pdf"
                      className="sr-only"
                      onChange={(e) => setSelectedFileName(e.target.files?.[0]?.name || null)}
                    />
                    {editingItem?.file_url && (
                      <p className="mt-3 text-xs text-[#64748B]">
                        Fichier actuel conservé si vous n'en choisissez pas un nouveau.{" "}
                        <a href={editingItem.file_url} target="_blank" rel="noopener noreferrer" className="text-[#3B82F6] font-medium underline">
                          Voir
                        </a>
                      </p>
                    )}
                  </FormField>
                </>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-transparent border border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9] rounded-lg px-5 h-11 font-medium transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white rounded-lg px-5 h-11 font-medium transition-colors min-w-[160px]"
                >
                  {uploading ? "Traitement..." : "Enregistrer"}
                </button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* === MODAL: DELETE CONFIRMATION === */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="bg-white rounded-xl max-w-sm p-0 border-none overflow-hidden">
          <div className="p-8 text-center">
            <div className="bg-[#FEF2F2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 text-[#EF4444]">
              <Trash2 className="h-7 w-7" />
            </div>
            <DialogTitle className="text-xl font-semibold text-[#1E293B] mb-2">
              Confirmer la suppression
            </DialogTitle>
            <p className="text-sm text-[#64748B] leading-relaxed mb-6">
              Cette action est irréversible. Vous allez supprimer :<br />
              <span className="font-medium text-[#1E293B]">"{itemToDelete?.label}"</span>
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={confirmDelete}
                className="bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-lg h-11 font-medium transition-colors"
              >
                Oui, supprimer
              </button>
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="bg-transparent text-[#64748B] hover:bg-[#F1F5F9] rounded-lg h-11 font-medium transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* === MODAL: CERT DETAILS === */}
      <Dialog open={isCertOpen} onOpenChange={setIsCertOpen}>
        <DialogContent className="bg-white rounded-xl max-w-2xl p-0 border-none overflow-hidden max-h-[90vh] flex flex-col">
          <div className="overflow-y-auto p-8 custom-scrollbar">
            <DialogHeader className="mb-6">
              <div className="flex items-center gap-4 text-left">
                <div className="h-12 w-12 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-lg font-semibold shrink-0">
                  {selectedCert?.nom?.[0]?.toUpperCase() || "?"}
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-xl font-semibold text-[#1E293B] truncate">
                    {selectedCert?.prenom} {selectedCert?.nom}
                  </DialogTitle>
                  <p className="text-xs text-[#64748B] uppercase tracking-wider mt-0.5">
                    Demande de Certificat de Baptême
                  </p>
                </div>
              </div>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <SubsectionTitle label="Identité & Contact" />
                <InfoLabel
                  label="Date de naissance"
                  value={selectedCert?.date_naissance ? new Date(selectedCert.date_naissance).toLocaleDateString('fr-FR') : "Non précisée"}
                />
                <InfoLabel label="Email" value={selectedCert?.email} isLink href={`mailto:${selectedCert?.email}`} />
                <InfoLabel label="Téléphone" value={selectedCert?.telephone} isLink href={`tel:${selectedCert?.telephone}`} />
              </div>
              <div className="space-y-4">
                <SubsectionTitle label="Parents" />
                <InfoLabel label="Nom du Père" value={selectedCert?.nom_pere} />
                <InfoLabel label="Nom de la Mère" value={selectedCert?.nom_mere} />
              </div>
              <div className="md:col-span-2 bg-[#F8FAFC] p-5 rounded-xl border border-[#E2E8F0] space-y-4">
                <SubsectionTitle label="Informations sur le baptême" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InfoLabel label="Église" value={selectedCert?.eglise_bapteme} />
                  <InfoLabel
                    label="Date (approximative)"
                    value={selectedCert?.date_bapteme ? new Date(selectedCert.date_bapteme).toLocaleDateString('fr-FR') : "Inconnue"}
                  />
                  <div className="md:col-span-2">
                    <InfoLabel label="Adresse au moment du baptême" value={selectedCert?.adresse_moment_bapteme} />
                  </div>
                </div>
              </div>
              <div className="md:col-span-2 space-y-4">
                <SubsectionTitle label="Traitement de la demande" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InfoLabel label="Motif" value={selectedCert?.motif} highlight />
                  <InfoLabel label="Adresse d'envoi" value={selectedCert?.adresse_envoi} />
                </div>
                {selectedCert?.remarques && (
                  <div className="p-4 bg-[#FFFBEB] rounded-lg border border-[#F59E0B]/30">
                    <p className="text-xs font-semibold text-[#F59E0B] uppercase mb-1.5">Remarques</p>
                    <p className="text-sm text-[#475569] italic">"{selectedCert.remarques}"</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3 pt-5 border-t border-[#E2E8F0]">
              <button
                onClick={() => setIsCertOpen(false)}
                className="bg-transparent border border-[#E2E8F0] text-[#64748B] hover:bg-[#F1F5F9] rounded-lg px-5 h-11 font-medium transition-colors"
              >
                Fermer
              </button>
              <button
                onClick={() => triggerDelete('demandes_certificat', selectedCert.id, `Demande de ${selectedCert.nom}`)}
                className="bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-lg px-5 h-11 font-medium transition-colors inline-flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" /> Supprimer
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// === SECTION COMPONENTS ===

function SectionHeader({ title, action }) {
  return (
    <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
      <h2 className="text-lg font-semibold text-[#1E293B]">{title}</h2>
      {action}
    </div>
  )
}

function PrimaryButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg h-10 px-5 font-medium inline-flex items-center gap-2 transition-colors text-sm"
    >
      {children}
    </button>
  )
}

function IconButton({ onClick, children, variant = "edit" }) {
  const styles = variant === "delete"
    ? "text-[#EF4444] hover:bg-[#FEF2F2]"
    : "text-[#64748B] hover:bg-[#F1F5F9]"
  return (
    <button
      onClick={onClick}
      className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${styles}`}
    >
      {children}
    </button>
  )
}

function EmptyState({ icon: Icon, label }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-[#E2E8F0] text-[#94A3B8]">
      <Icon className="h-10 w-10 mb-3 opacity-30" />
      <p className="text-sm">{label}</p>
    </div>
  )
}

function CardThumbnail({ src, fallback }) {
  if (src) {
    return <img src={src} className="w-[60px] h-[60px] rounded-lg object-cover shrink-0" alt="" />
  }
  return (
    <div className="w-[60px] h-[60px] rounded-lg bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center text-xl font-semibold shrink-0">
      {fallback?.[0]?.toUpperCase() || "?"}
    </div>
  )
}

function CategoryBadge({ children }) {
  if (!children) return null
  return (
    <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#EFF6FF] text-[#3B82F6] text-[11px] font-medium uppercase tracking-wide">
      {children}
    </span>
  )
}

function MessagesSection({ messages, onView }) {
  if (messages.length === 0) {
    return <EmptyState icon={MessageSquareOff} label="Votre boîte est vide." />
  }
  return (
    <>
      <SectionHeader title={`${messages.length} message${messages.length > 1 ? "s" : ""}`} />
      <div className="space-y-3">
        {messages.map(msg => (
          <button
            key={msg.id}
            onClick={() => onView(msg)}
            className="w-full text-left bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 flex items-center gap-4 animate-in fade-in duration-300"
          >
            {!msg.lu_at && <span aria-label="Message non lu" className="h-2 w-2 rounded-full bg-[#3B82F6] shrink-0" />}
            <div className="h-10 w-10 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center font-semibold shrink-0">
              {msg.nom?.[0]?.toUpperCase() || "?"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline gap-3 mb-0.5">
                <p className="font-semibold text-[#1E293B] truncate text-sm">{msg.nom}</p>
                <span className="text-[13px] text-[#94A3B8] whitespace-nowrap">
                  {new Date(msg.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-[#64748B] truncate">{msg.email}</p>
              <p className="text-sm text-[#64748B] truncate mt-1 italic">"{msg.message}"</p>
            </div>
          </button>
        ))}
      </div>
    </>
  )
}

function NewsSection({ news, onCreate, onEdit, onDelete }) {
  return (
    <>
      <SectionHeader
        title="Toutes les actualités"
        action={
          <PrimaryButton onClick={onCreate}>
            <Plus className="h-4 w-4" /> Créer une news
          </PrimaryButton>
        }
      />
      {news.length === 0 ? (
        <EmptyState icon={Newspaper} label="Aucune actualité publiée." />
      ) : (
        <div className="space-y-3">
          {news.map(item => (
            <div
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 flex items-center gap-4 animate-in fade-in duration-300"
            >
              <CardThumbnail src={item.image_url} fallback={item.title} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1E293B] truncate mb-1.5">{item.title}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <CategoryBadge>{item.category}</CategoryBadge>
                  {item.is_featured && (
                    <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FFFBEB] text-[#F59E0B] text-[11px] font-medium uppercase tracking-wide">
                      À la une
                    </span>
                  )}
                  {item.created_at && (
                    <span className="text-[13px] text-[#94A3B8]">
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <IconButton onClick={() => onEdit(item)}><Edit2 className="h-4 w-4" /></IconButton>
                <IconButton onClick={() => onDelete(item)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function EventsSection({ events, onCreate, onEdit, onDelete }) {
  return (
    <>
      <SectionHeader
        title="Agenda de l'unité"
        action={
          <PrimaryButton onClick={onCreate}>
            <Plus className="h-4 w-4" /> Ajouter un événement
          </PrimaryButton>
        }
      />
      {events.length === 0 ? (
        <EmptyState icon={Calendar} label="Aucun événement programmé." />
      ) : (
        <div className="space-y-3">
          {events.map(ev => (
            <div
              key={ev.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 flex items-center gap-4 animate-in fade-in duration-300"
            >
              <div className="bg-[#EFF6FF] text-[#3B82F6] h-[60px] w-[60px] rounded-lg flex flex-col items-center justify-center font-bold leading-none shrink-0">
                <span className="text-lg">{ev.day}</span>
                <span className="text-[10px] uppercase mt-0.5">{ev.month}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1E293B] truncate mb-1">{ev.title}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  {ev.category && <CategoryBadge>{ev.category}</CategoryBadge>}
                  {ev.location && (
                    <span className="text-[13px] text-[#64748B] flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {ev.location}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <IconButton onClick={() => onEdit(ev)}><Edit2 className="h-4 w-4" /></IconButton>
                <IconButton onClick={() => onDelete(ev)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function IntentionsSection({ intentions, onApprove, onDelete }) {
  const pending = intentions.filter(i => !i.is_approved)
  const approved = intentions.filter(i => i.is_approved)
  return (
    <>
      <SectionHeader title="Intentions en attente de validation" />
      {pending.length === 0 ? (
        <EmptyState icon={Heart} label="Rien à modérer pour l'instant." />
      ) : (
        <div className="space-y-3">
          {pending.map(int => (
            <div
              key={int.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 animate-in fade-in duration-300"
            >
              <p className="text-[#1E293B] leading-relaxed italic mb-4">"{int.texte}"</p>
              <div className="flex justify-between items-center pt-4 border-t border-[#E2E8F0] gap-3 flex-wrap">
                <span className="text-xs text-[#94A3B8] uppercase tracking-wide">
                  Envoyé par <span className="font-medium text-[#475569]">{int.prenom}</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onApprove(int.id)}
                    className="bg-[#10B981] hover:bg-[#059669] text-white rounded-lg h-9 px-4 font-medium text-sm inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Check className="h-4 w-4" /> Approuver
                  </button>
                  <IconButton onClick={() => onDelete(int)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12">
        <SectionHeader title="Intentions publiées sur le site" />
      </div>
      {approved.length === 0 ? (
        <EmptyState icon={Heart} label="Aucune intention publiée." />
      ) : (
        <div className="space-y-3">
          {approved.map(int => (
            <div
              key={int.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 animate-in fade-in duration-300"
            >
              <p className="text-[#1E293B] leading-relaxed italic mb-4">"{int.texte}"</p>
              <div className="flex justify-between items-center pt-4 border-t border-[#E2E8F0] gap-3 flex-wrap">
                <span className="text-xs text-[#94A3B8] uppercase tracking-wide">
                  Par <span className="font-medium text-[#475569]">{int.prenom}</span> · {new Date(int.created_at).toLocaleDateString('fr-FR')}
                </span>
                <IconButton onClick={() => onDelete(int)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function FuneraillesSection({ funerailles, onCreate, onEdit, onDelete }) {
  return (
    <>
      <SectionHeader
        title="Annonces de décès"
        action={
          <PrimaryButton onClick={onCreate}>
            <Plus className="h-4 w-4" /> Signaler un décès
          </PrimaryButton>
        }
      />
      {funerailles.length === 0 ? (
        <EmptyState icon={Cross} label="Aucune annonce." />
      ) : (
        <div className="space-y-3">
          {funerailles.map(f => (
            <div
              key={f.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 flex items-center gap-4 animate-in fade-in duration-300"
            >
              <div className="w-[60px] h-[60px] rounded-lg bg-[#F1F5F9] text-[#64748B] flex items-center justify-center shrink-0">
                <Cross className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1E293B] truncate mb-1">{f.nom_defunt}</p>
                <p className="text-[13px] text-[#64748B]">
                  {new Date(f.date_funerailles).toLocaleDateString('fr-FR')} à <span className="font-medium text-[#475569]">{f.heure}</span> · Église {f.lieu}
                </p>
              </div>
              <div className="flex gap-1 shrink-0">
                <IconButton onClick={() => onEdit(f)}><Edit2 className="h-4 w-4" /></IconButton>
                <IconButton onClick={() => onDelete(f)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function FeuillesSection({ feuilles, onCreate, onEdit, onDelete }) {
  return (
    <>
      <SectionHeader
        title="Feuilles de semaine"
        action={
          <PrimaryButton onClick={onCreate}>
            <Plus className="h-4 w-4" /> Déposer une feuille
          </PrimaryButton>
        }
      />
      {feuilles.length === 0 ? (
        <EmptyState icon={FileText} label="Aucune feuille déposée." />
      ) : (
        <div className="space-y-3">
          {feuilles.map(f => (
            <div
              key={f.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#CBD5E1] transition-all duration-200 flex items-center gap-4 animate-in fade-in"
            >
              <div className="w-[60px] h-[60px] rounded-lg bg-[#F1F5F9] text-[#64748B] flex items-center justify-center shrink-0">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1E293B] truncate mb-1">{f.titre}</p>
                <p className="text-[13px] text-[#64748B]">
                  Semaine du <span className="font-medium text-[#475569]">{new Date(f.date_semaine).toLocaleDateString('fr-FR')}</span>
                  {" · "}
                  <a href={f.file_url} target="_blank" rel="noopener noreferrer" className="text-[#3B82F6] hover:underline">
                    Voir le fichier
                  </a>
                </p>
              </div>
              <div className="flex gap-1 shrink-0">
                <IconButton onClick={() => onEdit(f)}><Edit2 className="h-4 w-4" /></IconButton>
                <IconButton onClick={() => onDelete(f)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function CertsSection({ certificats, onView, onMarkDone, onDelete }) {
  return (
    <>
      <SectionHeader title="Demandes de certificats" />
      {certificats.length === 0 ? (
        <EmptyState icon={FileText} label="Aucune demande reçue." />
      ) : (
        <div className="space-y-3">
          {certificats.map(c => (
            <div
              key={c.id}
              className={`bg-white border rounded-xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md transition-all duration-200 flex items-center gap-4 animate-in fade-in duration-300 ${c.est_traite ? "border-[#E2E8F0] opacity-70" : "border-[#E2E8F0] hover:border-[#CBD5E1]"}`}
            >
              <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${c.est_traite ? "bg-[#94A3B8]" : "bg-[#10B981]"}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="font-semibold text-[#1E293B] truncate">{c.prenom} {c.nom}</p>
                  {c.est_traite && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#64748B] text-[11px] font-medium uppercase">
                      Traité
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[#64748B]">
                  Motif : <span className="font-medium text-[#475569]">{c.motif}</span>
                </p>
                <p className="text-[12px] text-[#94A3B8] mt-0.5">
                  Reçue le {new Date(c.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                <button
                  onClick={() => onView(c)}
                  className="bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] rounded-lg h-9 px-4 font-medium text-sm transition-colors"
                >
                  Détails
                </button>
                {!c.est_traite && (
                  <button
                    onClick={() => onMarkDone(c.id)}
                    className="bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg h-9 px-4 font-medium text-sm transition-colors"
                  >
                    Marquer comme fait
                  </button>
                )}
                <IconButton onClick={() => onDelete(c)} variant="delete"><Trash2 className="h-4 w-4" /></IconButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

// === FORM HELPERS ===

function FormField({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#475569] mb-1.5">{label}</label>
      {children}
    </div>
  )
}

function SubsectionTitle({ label }) {
  return (
    <h4 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] border-b border-[#E2E8F0] pb-2 mb-3">
      {label}
    </h4>
  )
}

function InfoLabel({ label, value, isLink, href, highlight }) {
  return (
    <div>
      <p className="text-[11px] font-medium text-[#94A3B8] uppercase tracking-wide mb-1">{label}</p>
      {isLink && value ? (
        <a href={href} className="text-sm text-[#3B82F6] hover:underline block truncate font-medium">{value}</a>
      ) : (
        <p className={`text-sm ${highlight ? "text-[#1E293B] font-semibold" : "text-[#475569]"}`}>
          {value || "—"}
        </p>
      )}
    </div>
  )
}
