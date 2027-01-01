import json
from pathlib import Path

import pytest
from bs4 import BeautifulSoup
from PIL import Image

from mealie.routes import spa
from mealie.routes.spa.manifest import serve_manifest
from tests.utils.factories import build_recipe

PUBLIC_DIR = Path(__file__).parents[2] / "frontend" / "public"


def get_manifest() -> dict:
    return json.loads(serve_manifest().body)


def get_link_preview(image: str | None) -> tuple[set[str], list[str]]:
    """Returns the pictures in the meta tags and in the schema.org data of a recipe page"""
    recipe = build_recipe(name="Test recipe", image=image)
    soup = BeautifulSoup(spa.content_with_meta("home", recipe), "html.parser")
    script = soup.find("script", type="application/ld+json")
    assert script

    meta_images = {
        str(tag["content"]) for tag in soup.find_all("meta", attrs={"property": ["og:image", "twitter:image"]})
    }
    return meta_images, json.loads(script.text)["image"]


@pytest.fixture
def spa_page(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setattr(spa, "__contents", "<html><head></head><body></body></html>")
    monkeypatch.setattr(spa.__app_settings, "BASE_URL", "https://recipes.example.com")


def test_manifest_has_our_icons():
    icons = {(icon["src"], icon["sizes"], icon["purpose"]) for icon in get_manifest()["icons"]}
    assert icons == {
        ("/zamlr/icon-192.png", "192x192", "any"),
        ("/zamlr/icon-512.png", "512x512", "any"),
        ("/zamlr/icon-maskable-192.png", "192x192", "maskable"),
        ("/zamlr/icon-maskable-512.png", "512x512", "maskable"),
    }


def test_manifest_icons_exist():
    manifest = get_manifest()
    icons = manifest["icons"] + [icon for shortcut in manifest["shortcuts"] for icon in shortcut["icons"]]

    for icon in icons:
        with Image.open(PUBLIC_DIR / icon["src"].lstrip("/")) as image:
            assert f"{image.width}x{image.height}" == icon["sizes"]


def test_manifest_does_not_show_mealie():
    manifest = get_manifest()
    assert manifest["description"].startswith("Recipe Zamlr ")
    assert "screenshots" not in manifest
    assert [shortcut["name"] for shortcut in manifest["shortcuts"]] == ["Shopping Lists", "Meal Planner"]


def test_link_preview_without_photo_shows_our_icon(spa_page: None):
    icon_url = "https://recipes.example.com/zamlr/icon-512.png"
    assert get_link_preview(image=None) == ({icon_url}, [icon_url])
    assert (PUBLIC_DIR / "zamlr" / "icon-512.png").is_file()


def test_link_preview_with_photo_shows_the_photo(spa_page: None):
    meta_images, schema_images = get_link_preview(image="abc")
    assert len(meta_images) == 1
    assert meta_images == set(schema_images)
    assert "/api/media/recipes/" in schema_images[0]
