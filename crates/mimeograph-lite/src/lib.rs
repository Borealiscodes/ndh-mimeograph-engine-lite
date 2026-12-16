#![no_std]
#![forbid(unsafe_code)]

/// Governance invariants (g8t.is / kin.8b.is alignment)
pub const ADVISORY_ONLY: bool = true;
pub const AUTHORIZES_DEVICE_INSTALL: bool = false;

// --- Pinned g8t.is Crown #1 Primitives ---

/// Capsule: clamp_i64 (df236abba949 · BLAKE3: c90b338be5e4)
#[inline]
pub const fn clamp_i64(val: i64, min: i64, max: i64) -> i64 {
    if val < min {
        min
    } else if val > max {
        max
    } else {
        val
    }
}

/// Capsule: dyad_rne_shr16_i64 (522073ce5559 · BLAKE3: cb7af7a826bf)
/// Round-to-nearest-even Q32 -> Q16 shift for drift-free fixed-point scaling
#[inline]
pub const fn dyad_rne_shr16_i64(x: i64) -> i64 {
    let q = x >> 16;
    let rem = x & 0xFFFF;
    if rem > 0x8000 || (rem == 0x8000 && (q & 1) == 1) {
        q + 1
    } else {
        q
    }
}

/// Capsule: fx_sqrt_q16 (a1d5964d0395 · BLAKE3: 5f315382a2ed)
/// Exact Q16.16 integer square root via 64-bit integer Newton/bit-by-bit root
#[inline]
pub const fn fx_sqrt_q16(x_q16: i64) -> i64 {
    if x_q16 <= 0 {
        return 0;
    }
    let scaled: u128 = (x_q16 as u128) << 16;
    let mut op = scaled;
    let mut res: u128 = 0;
    let mut one: u128 = 1u128 << 126;

    while one > op {
        one >>= 2;
    }
    while one != 0 {
        if op >= res + one {
            op -= res + one;
            res = (res >> 1) + one;
        } else {
            res >>= 1;
        }
        one >>= 2;
    }
    res as i64
}

/// Capsule: believes_spherepop_pop_u64 (c7d726de6a22 · BLAKE3: c7bbbc61df77)
#[inline]
pub const fn believes_spherepop_pop_u64(state_mask: u64, frontier_mask: u64) -> u64 {
    state_mask & !frontier_mask
}

/// Capsule: ayeos_g8t_snap_v2_seal (ba6de339368b · BLAKE3: 571b6895da2b)
#[inline]
pub const fn ayeos_g8t_snap_v2_seal(delta_q16: i64, round_id: i64) -> u64 {
    let a = (delta_q16 as u64).wrapping_mul(0x9E37_79B9_7F4A_7C15);
    let b = (round_id as u64).wrapping_mul(0xBF58_476D_1CE4_E5B9);
    let mut z = a ^ b.rotate_left(31);
    z = (z ^ (z >> 30)).wrapping_mul(0x94D0_49BB_1331_11EB);
    z ^ (z >> 31)
}

// --- New Domain Capsules for g8t.is Submission ---

/// Capsule: checkpoint_eval_u32 (Target Tier: exhaustively_checked)
/// Evaluates packed u32 document flags against directive rules (DIR-402, DIR-409).
/// Bit 0: SWORN_STATEMENT | Bit 1: CORROBORATION | Bit 2: JURISDICT_CONFLICT | Bit 3: DETENTION_HOLD
/// Return codes: 0 = PASS, 1 = HOLD_UNESTABLISHED (DIR-402), 2 = HOLD_CONFLICT_H1 (DIR-409), 3 = HOLD_ARBITRARY
#[no_mangle]
pub extern "C" fn checkpoint_eval_u32(doc_flags: u32, directive_id: u32) -> u32 {
    let has_sworn = (doc_flags & 0b0001) != 0;
    let has_corrob = (doc_flags & 0b0010) != 0;
    let has_conflict = (doc_flags & 0b0100) != 0;
    let has_detention = (doc_flags & 0b1000) != 0;

    match directive_id {
        // DIR-402: Statutory non-interpolation check (e.g., Conn. Gen. Stat. § 17b-112a allowable proof)
        402 => {
            if has_conflict {
                2 // HOLD_CONFLICT_H1: preserve discrepancy verbatim
            } else if !has_sworn && !has_corrob {
                1 // HOLD_UNESTABLISHED: missing primary proof
            } else {
                0 // PASS
            }
        }
        // DIR-409: Cross-border / administrative detention audit
        409 => {
            if has_detention && has_conflict {
                3 // HOLD_ARBITRARY: record state contradiction without smoothing
            } else if has_conflict {
                2
            } else {
                0
            }
        }
        _ => {
            if has_conflict { 2 } else { 0 }
        }
    }
}

/// Capsule: clause_select_u16 (Target Tier: formally_verified)
/// Maps (mode_bit, tension_tier, directive_code) -> deterministic template clause ID.
/// mode_bit: 0 = ARCHIVIST, 1 = SAMIZDAT
/// tension_tier: 0 = FLAT (H^1 == 0), 1 = MODERATE, 2 = HIGH_RUPTURE (H^1 != 0)
#[no_mangle]
pub extern "C" fn clause_select_u16(mode_bit: u8, tension_tier: u8, directive_code: u32) -> u16 {
    let m = (mode_bit & 1) as u16;
    let t = if tension_tier > 2 { 2 } else { tension_tier as u16 };
    let c = if directive_code > 3 { 3 } else { directive_code as u16 };
    // Bijective packing into 24 verified template slots (0..23)
    (m * 12) + (t * 4) + c
}

/// Combined Snap-Circuit Step (Zero-alloc FFI / WASM entrypoint)
#[no_mangle]
pub extern "C" fn snap_circuit_step(
    coboundary_sq_q16: i64,
    round_id: i64,
    doc_flags: u32,
    directive_id: u32,
    mode_bit: u8,
) -> u64 {
    let norm_q16 = fx_sqrt_q16(coboundary_sq_q16);
    let tension_tier: u8 = if norm_q16 == 0 {
        0
    } else if norm_q16 < 65536 {
        1
    } else {
        2
    };
    let dir_code = checkpoint_eval_u32(doc_flags, directive_id);
    let clause_id = clause_select_u16(mode_bit, tension_tier, dir_code);
    let seal = ayeos_g8t_snap_v2_seal(norm_q16, round_id);
    // Pack clause_id (low 16 bits) + dir_code (next 8 bits) + high 40 bits of seal
    (seal & 0xFFFF_FFFF_FF00_0000) | ((dir_code as u64 & 0xFF) << 16) | (clause_id as u64)
}
