def get_safe_ordering(
    request,
    allowed_fields,
    default_ordering,
):
    ordering = request.query_params.get(
        "ordering",
        default_ordering,
    )

    field_name = ordering.removeprefix("-")

    if field_name not in allowed_fields:
        return default_ordering

    return ordering