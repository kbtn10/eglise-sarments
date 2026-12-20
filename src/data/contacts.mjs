export const secretariat = {
  street: "Avenue Victor Rousseau 157",
  city: "1190 Forest",
  phone: "02 344 41 17",
  email: "secr.upsf@gmail.com",
}

export const catecheseEmail = "kt.upsf@gmail.com"

export function phoneHref(phone) {
  return "tel:" + phone.replaceAll(" ", "")
}

export const pastoralTeam = {
  charles: {
    name: "Père Charles Claver Ndandu Kwangi", initials: "CN",
    role: "Curé et responsable de l’Unité pastorale",
    phone: "0492 20 81 43", email: "claverndandu@yahoo.fr",
  },
  anicet: {
    name: "Père Anicet Placide Ngboyo Mopale", initials: "AN",
    role: "Coresponsable de l’Unité pastorale",
    phone: "0488 36 66 93", email: "placidanicet.ngboyo@gmail.com",
  },
  virginie: {
    name: "Virginie Dusenge", initials: "VD",
    role: "Animatrice pastorale",
    phone: "0495 54 02 43", email: "dusvirg@gmail.com",
  },
  carmelo: {
    name: "Père Carmelo Horlador, MSP", initials: "CH",
    role: "Aumônier de la communauté philippine à Sainte-Marie Mère de Dieu",
    phone: "0472 54 33 93", email: "carmelo_horlador@yahoo.com",
  },
}
