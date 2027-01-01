import pytest
from fastapi.testclient import TestClient

from mealie.core.zamlr_version import get_mealie_version
from mealie.routes.admin import admin_about
from tests.utils import api_routes
from tests.utils.fixture_schemas import TestUser


@pytest.mark.parametrize(
    "version, expected",
    [
        ("v3.33.0-zamlr.1", "v3.33.0"),
        ("v3.33.0-zamlr.12", "v3.33.0"),
        ("v3.33.0", "v3.33.0"),
        ("v3.33.0-beta.1", "v3.33.0-beta.1"),
        ("v3.33.0-zamlr", "v3.33.0-zamlr"),
        ("develop", "develop"),
    ],
)
def test_get_mealie_version(version: str, expected: str):
    assert get_mealie_version(version) == expected


@pytest.mark.parametrize(
    "version, latest, is_up_to_date",
    [
        ("v3.33.0-zamlr.1", "v3.33.0", True),
        ("v3.33.0-zamlr.2", "v3.33.0", True),
        ("v3.32.0-zamlr.1", "v3.33.0", False),
        ("v3.33.0-zamlr.1", "v3.33.1", False),
        ("v3.33.0-zamlr.1", "error fetching version", False),
        ("v3.33.0", "v3.33.0", True),
        ("v3.32.0", "v3.33.0", False),
        ("develop", "v3.33.0", True),
        ("nightly", "v3.33.0", True),
    ],
)
def test_check_app_config_compares_the_mealie_version(
    api_client: TestClient,
    admin_user: TestUser,
    monkeypatch: pytest.MonkeyPatch,
    version: str,
    latest: str,
    is_up_to_date: bool,
):
    monkeypatch.setattr(admin_about, "APP_VERSION", version)
    monkeypatch.setattr(admin_about, "get_latest_version", lambda: latest)

    response = api_client.get(api_routes.admin_about_check, headers=admin_user.token)
    assert response.status_code == 200
    assert response.json()["isUpToDate"] is is_up_to_date
