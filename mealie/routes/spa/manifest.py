import json
from urllib.parse import urlparse

from fastapi import Response

from mealie.core.config import get_app_settings


def serve_manifest():
    settings = get_app_settings()
    sub_path = urlparse(settings.BASE_URL).path or "/"

    manifest = {
        "name": settings.branding.name,
        "short_name": settings.branding.name,
        "id": "/",
        "start_url": sub_path,
        "scope": sub_path,
        "display": "standalone",
        "background_color": "#1E1E1E",
        "theme_color": settings.theme.light_primary,
        # ZAMLR: our description
        "description": "Recipe Zamlr is a recipe manager with a meal planner and shopping lists.",
        "lang": "en",
        "display_override": ["standalone", "minimal-ui", "browser", "window-controls-overlay"],
        "categories": ["food", "lifestyle"],
        "prefer_related_applications": False,
        "handle_links": "preferred",
        "launch_handler": {"client_mode": ["focus-existing", "auto"]},
        "edge_side_panel": {"preferred_width": 400},
        "share_target": {
            "action": "/r/create/url",
            "method": "GET",
            "enctype": "application/x-www-form-urlencoded",
            "params": {
                # 'url' is the field Chrome Android populates when sharing a page URL
                "url": "recipe_import_url",
                # 'text' is used by apps that share URLs as plain text; mapped to a
                # separate param so the page can fall back to it when 'url' is absent
                "text": "recipe_import_text",
            },
        },
        # ZAMLR: our icons. There is no `screenshots` entry, because the pictures in /screenshots show Mealie.
        "icons": [
            {"src": "/zamlr/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": "/zamlr/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": "/zamlr/icon-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable"},
            {"src": "/zamlr/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
        "shortcuts": [
            {
                "name": "Shopping Lists",
                "short_name": "Shopping Lists",
                "description": "Open the shopping lists",
                "url": "/shopping-lists",
                "icons": [
                    {"src": "/icons/mdiFormatListChecks-192x192.png", "sizes": "192x192"},
                    {"src": "/icons/mdiFormatListChecks-96x96.png", "sizes": "96x96"},
                ],
            },
            {
                "name": "Meal Planner",
                "short_name": "Meal Planner",
                "description": "Open the meal planner",
                "url": "/household/mealplan/planner/view",
                "icons": [
                    {"src": "/icons/mdiCalendarMultiselect-192x192.png", "sizes": "192x192"},
                    {"src": "/icons/mdiCalendarMultiselect-96x96.png", "sizes": "96x96"},
                ],
            },
        ],
    }

    return Response(
        content=json.dumps(manifest),
        media_type="application/manifest+json",
        headers={"Cache-Control": "no-cache"},
    )
