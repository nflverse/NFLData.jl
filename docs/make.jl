using Documenter, NFLData, DataFrames

makedocs(
    sitename="NFLData.jl",
    format = Documenter.HTML(assets = ["assets/nflverse-link.js"]),
    pages = [
        "Home" => "index.md",
        "Loaders" => "loaders.md",
        "Utilities" => "helpers.md",
        "Caching" => "caching.md",
        "NFLVerse and additional resources" => "additional.md"
    ]
)

deploydocs(
    repo = "github.com/nflverse/NFLData.jl.git"
)