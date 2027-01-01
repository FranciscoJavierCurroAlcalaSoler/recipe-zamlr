import re

_ZAMLR_SUFFIX = re.compile(r"-zamlr\.\d+$")


def get_mealie_version(version: str) -> str:
    """Returns the Mealie version that a Recipe Zamlr version is based on: `v3.33.0-zamlr.1` gives `v3.33.0`."""
    return _ZAMLR_SUFFIX.sub("", version)
