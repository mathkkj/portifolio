import { useState } from "react";
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { contactLinks, projectCategories, projectNumber, projectsOfCategory } from "@portifolio/shared";
import type { Locale, Project } from "@portifolio/shared";
import { colors } from "./src/theme";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3333";
// assets do site publicado (web/public) — RN nao resolve caminhos relativos do Vite
const ASSET_BASE = process.env.EXPO_PUBLIC_ASSET_URL ?? "https://mathkkj.github.io/portifolio";
const asset = (src: string) => `${ASSET_BASE}/${src}`;

function openUrl(url: string) {
  void Linking.openURL(url);
}

function ProjectDetails({ project, locale }: { project: Project; locale: Locale }) {
  const [stats, setStats] = useState<string | null>(null);

  const loadStats = async () => {
    setStats("…");
    try {
      const res = await fetch(`${API_URL}/api/projects/${project.id}/stats?lang=${locale}`);
      if (!res.ok) throw new Error("API indisponivel");
      const data = (await res.json()) as { commits: number | string | null; downloads: number | null };
      setStats(
        `${locale === "pt" ? "commits" : "commits"}: ${data.commits ?? "—"} · itch.io: ${data.downloads ?? "—"}`,
      );
    } catch {
      setStats(locale === "pt" ? "API offline — inicie o back-end" : "API offline — start the back-end");
    }
  };

  return (
    <View style={styles.details}>
      <Text style={styles.description}>{project.description[locale]}</Text>
      <View style={styles.tags}>
        {project.tags.map((tag) => (
          <Text key={tag.pt} style={styles.tag}>
            {tag[locale]}
          </Text>
        ))}
      </View>
      {project.gallery.map((item) => (
        <View key={item.src} style={styles.media}>
          {item.type === "image" ? (
            <Image source={{ uri: asset(item.src) }} style={styles.mediaImage} resizeMode="cover" />
          ) : (
            <Pressable onPress={() => openUrl(asset(item.src))}>
              <Text style={styles.link}>▶ {item.caption[locale]}</Text>
            </Pressable>
          )}
          <Text style={styles.caption}>{item.caption[locale]}</Text>
        </View>
      ))}
      <View style={styles.actions}>
        {project.links.map((link) => (
          <Pressable key={link.url} style={styles.button} onPress={() => openUrl(link.url)}>
            <Text style={styles.buttonText}>{link.label[locale]} ↗</Text>
          </Pressable>
        ))}
        <Pressable style={[styles.button, styles.buttonGhost]} onPress={() => void loadStats()}>
          <Text style={styles.buttonText}>{locale === "pt" ? "Ver estatísticas (API)" : "View stats (API)"}</Text>
        </Pressable>
      </View>
      {stats !== null && <Text style={styles.stats}>{stats}</Text>}
    </View>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.logo}>
          mathdev<Text style={styles.logoDot}>.</Text>
        </Text>
        <Pressable style={styles.langButton} onPress={() => setLocale((l) => (l === "pt" ? "en" : "pt"))}>
          <Text style={styles.langText}>{locale === "pt" ? "EN" : "PT"}</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {projectCategories.map((category) => {
          const items = projectsOfCategory(category.id);
          if (items.length === 0) return null;
          return (
            <View key={category.id} style={styles.categorySection}>
              <Text style={styles.label}>{category.label[locale]}</Text>
              <Text style={styles.title}>{category.title[locale]}</Text>
              <Text style={styles.categoryDescription}>{category.description[locale]}</Text>
              {items.map((project) => (
                <View key={project.id} style={styles.card}>
                  <Pressable onPress={() => setExpanded((cur) => (cur === project.id ? null : project.id))}>
                    <Image source={{ uri: asset(project.cover) }} style={styles.cover} resizeMode="cover" />
                    <Text style={styles.cardTitle}>
                      {projectNumber(project)} · {project.title}
                    </Text>
                    <Text style={styles.cardSummary}>{project.summary[locale]}</Text>
                  </Pressable>
                  {expanded === project.id && <ProjectDetails project={project} locale={locale} />}
                </View>
              ))}
            </View>
          );
        })}

        <Text style={[styles.label, styles.sectionLabel]}>
          {locale === "pt" ? "CONTATO / 04" : "CONTACT / 04"}
        </Text>
        {contactLinks.map((link) => (
          <Pressable key={link.numero} style={styles.contact} onPress={() => openUrl(link.href)}>
            <Text style={styles.contactType}>
              {link.numero} · {link.type}
            </Text>
            <Text style={styles.contactLabel}>{link.label} ↗</Text>
          </Pressable>
        ))}
        <View style={styles.footerPlaceholder} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logo: { color: colors.text, fontSize: 20, fontWeight: "bold" },
  logoDot: { color: colors.accent },
  langButton: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  langText: { color: colors.accent, fontWeight: "bold" },
  content: { padding: 20, gap: 16 },
  label: { color: colors.accent2, letterSpacing: 2, fontSize: 12 },
  sectionLabel: { marginTop: 24 },
  title: { color: colors.text, fontSize: 28, fontWeight: "bold", marginBottom: 8 },
  categorySection: { gap: 16 },
  categoryDescription: { color: colors.muted, marginBottom: 8 },
  card: { backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.border, borderRadius: 16, overflow: "hidden" },
  cover: { width: "100%", height: 180, backgroundColor: "#000" },
  cardTitle: { color: colors.text, fontSize: 18, fontWeight: "bold", paddingHorizontal: 16, paddingTop: 12 },
  cardSummary: { color: colors.muted, paddingHorizontal: 16, paddingBottom: 14, paddingTop: 4 },
  details: { padding: 16, gap: 12, borderTopWidth: 1, borderTopColor: colors.border },
  description: { color: colors.text, lineHeight: 20 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { color: colors.accent, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, overflow: "hidden" },
  media: { gap: 6 },
  mediaImage: { width: "100%", height: 160, borderRadius: 12 },
  caption: { color: colors.muted, fontSize: 12 },
  actions: { gap: 8 },
  button: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 10, alignItems: "center" },
  buttonGhost: { backgroundColor: "transparent", borderWidth: 1, borderColor: colors.accent },
  buttonText: { color: colors.bg, fontWeight: "bold" },
  link: { color: colors.accent },
  stats: { color: colors.muted },
  contact: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14, gap: 2 },
  contactType: { color: colors.muted, fontSize: 12 },
  contactLabel: { color: colors.text, fontWeight: "bold" },
  footerPlaceholder: { height: 24 },
});
