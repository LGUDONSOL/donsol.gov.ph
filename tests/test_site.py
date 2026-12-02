from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import unittest


ROOT = Path(__file__).resolve().parents[1]
HTML_FILE = ROOT / "index.html"


class SiteMarkup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.hrefs = []
        self.links = []
        self.local_refs = []
        self.images_without_alt = []
        self.external_blank_links_without_rel = []
        self.h1_count = 0
        self.main_ids = []
        self.lang = None
        self.meta = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "h1":
            self.h1_count += 1
        if tag == "main":
            self.main_ids.append(attrs.get("id"))
        if tag == "meta":
            self.meta.append(attrs)
        if tag == "img" and "alt" not in attrs:
            self.images_without_alt.append(attrs.get("src", "(no src)"))

        for attribute in ("src", "href"):
            value = attrs.get(attribute)
            if not value:
                continue
            if tag == "a" and attribute == "href":
                self.links.append(value)
            parsed = urlsplit(value)
            if parsed.scheme in {"http", "https", "tel", "mailto", "data"}:
                if tag == "a" and attrs.get("target") == "_blank":
                    rel = set(attrs.get("rel", "").lower().split())
                    if not {"noopener", "noreferrer"}.issubset(rel):
                        self.external_blank_links_without_rel.append(value)
                continue
            if value.startswith("#"):
                self.hrefs.append(value)
            elif attribute == "src" or (tag == "link" and attribute == "href"):
                self.local_refs.append(parsed.path)


class SiteStructureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = HTML_FILE.read_text(encoding="utf-8")
        cls.markup = SiteMarkup()
        cls.markup.feed(cls.source)

    def test_page_has_english_default_and_single_main_heading(self):
        self.assertEqual(self.markup.lang, "en")
        self.assertEqual(self.markup.h1_count, 1)
        self.assertEqual(self.markup.main_ids, ["main-content"])

    def test_ids_are_unique_and_fragment_links_resolve(self):
        self.assertEqual(len(self.markup.ids), len(set(self.markup.ids)))
        ids = set(self.markup.ids)
        for href in self.markup.hrefs:
            with self.subTest(href=href):
                self.assertIn(href[1:], ids)

    def test_local_assets_and_scripts_exist(self):
        for ref in self.markup.local_refs:
            target = (ROOT / ref.lstrip("/")).resolve()
            with self.subTest(ref=ref):
                self.assertTrue(target.is_relative_to(ROOT.resolve()))
                self.assertTrue(target.is_file(), f"Missing local file: {ref}")

    def test_all_images_have_alt_attribute(self):
        self.assertEqual(self.markup.images_without_alt, [])

    def test_new_tab_links_use_safe_rel_values(self):
        self.assertEqual(self.markup.external_blank_links_without_rel, [])

    def test_preview_is_not_indexable(self):
        robots = [
            item.get("content", "").lower()
            for item in self.markup.meta
            if item.get("name", "").lower() == "robots"
        ]
        self.assertTrue(any("noindex" in value and "nofollow" in value for value in robots))

    def test_supplied_assets_and_required_sections_exist(self):
        for asset in (
            "assets/municipal-seal.png",
            "assets/donsol-municipal-hall.webp",
        ):
            with self.subTest(asset=asset):
                self.assertTrue((ROOT / asset).is_file())
        for section_id in (
            "services",
            "notices",
            "government",
            "office-directory",
            "transparency",
            "visit-donsol",
            "accessibility",
        ):
            with self.subTest(section=section_id):
                self.assertIn(section_id, self.markup.ids)

    def test_no_separate_elgu_site_is_linked(self):
        self.assertFalse(any("elgu" in href.lower() for href in self.markup.links))
        self.assertNotIn("elgu-donsol", self.source.lower())

    def test_unavailable_public_data_api_row_is_not_shown(self):
        self.assertNotIn("Public datasets and API", self.source)
        self.assertNotIn("data api", (ROOT / "app.js").read_text(encoding="utf-8").lower())

    def test_tourism_preview_has_a_fallback_link(self):
        self.assertIn('src="https://www.donsol.gov.ph/Tourism.html"', self.source)
        self.assertIn('sandbox="allow-scripts"', self.source)
        self.assertIn('href="https://www.donsol.gov.ph/Tourism.html"', self.source)


if __name__ == "__main__":
    unittest.main()
