var SEARCH_INDEX = [
["macho_sign","mod","","Pure-Fero Mach-O 64-bit and Universal2 (Fat) ad-hoc SHA-256 code signer for macOS (Apple Silicon & Intel).","macho_sign/index.html"],
["MachoSignError","enum","macho_sign","Error returned while parsing or ad-hoc signing a Mach-O binary.","macho_sign/enum.MachoSignError.html"],
["Result","type","macho_sign","Result alias for Mach-O signing operations.","macho_sign/type.Result.html"],
["BundleHashes","struct","macho_sign","Optional bundle metadata digests embedded into CodeDirectory special slots (-1 for Info.plist and -3 for _CodeSignature/CodeResources).","macho_sign/struct.BundleHashes.html"],
["MachoSigner","struct","macho_sign","Pure-Fero Mach-O 64-bit and Universal2 (Fat) ad-hoc code signer.","macho_sign/struct.MachoSigner.html"],
["is_macho64","method","macho_sign::MachoSigner","Returns true if data starts with a little-endian 64-bit Mach-O magic (MH_MAGIC_64).","macho_sign/struct.MachoSigner.html#method.is_macho64"],
["is_fat_macho","method","macho_sign::MachoSigner","Returns true if data is a big-endian Universal (Fat) Mach-O container (FAT_MAGIC) containing between 1 and 16 architecture headers.","macho_sign/struct.MachoSigner.html#method.is_fat_macho"],
["is_macho","method","macho_sign::MachoSigner","Returns true if data is either a single-architecture 64-bit Mach-O binary or a Universal (Fat) Mach-O container supported by MachoSigner::adhoc_sign and Mach...","macho_sign/struct.MachoSigner.html#method.is_macho"],
["build_universal","method","macho_sign::MachoSigner","Combines one or more 64-bit Mach-O binaries (for example x86_64 and arm64) into a Universal2 Fat Mach-O binary (FAT_MAGIC) aligned to 16 KiB pages without ex...","macho_sign/struct.MachoSigner.html#method.build_universal"],
["adhoc_sign","method","macho_sign::MachoSigner","Applies a pure-Fero ad-hoc SHA-256 code signature to a standalone 64-bit Mach-O binary or every architecture slice of a Universal (Fat) Mach-O binary.","macho_sign/struct.MachoSigner.html#method.adhoc_sign"],
["adhoc_sign_bundle","method","macho_sign::MachoSigner","Applies a pure-Fero ad-hoc SHA-256 code signature to a 64-bit Mach-O binary or Universal (Fat) Mach-O binary inside a macOS .app bundle, binding Contents/Inf...","macho_sign/struct.MachoSigner.html#method.adhoc_sign_bundle"],
];
