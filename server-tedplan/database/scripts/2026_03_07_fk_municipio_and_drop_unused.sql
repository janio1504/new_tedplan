-- Migration: FK id_municipio -> municipios + drop unused empty tables
-- Generated for tedplan schema cleanup
BEGIN;

-- 1) Null orphan id_municipio values (municipios 3,4,5,6 no longer exist)

UPDATE tedplan.agua t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.arquivo_politica_municipal t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.atualizacao_plano_municipal t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.balanco t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.comunidades_tradicionais t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.concessionarias t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.conselho_municipal_saneamento_basico t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.controle_social_sms t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.cooperativa_associacao_catadores t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.dados_complementares_unidade_rs t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.dados_demograficos t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.dados_geograficos t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.drenagem_aguas_pluviais t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.esgoto t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.fn_agua_esgoto_sanitario t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.fn_drenagem_aguas_pluviais t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.fn_residuos_solidos t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.galeria t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.geral_agua_esgoto_sanitario t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.geral_da_ae_dh t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.geral_dados_hidrograficos t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.gestao_associada t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.indicador_municipio t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.participacao_controle_social t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.plano_municipal t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.politica_municipal t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.posts t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.presidencia_conselho_municipal_saneamento_basico t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.ps_abastecimento_agua t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.ps_drenagem_aguas_pluviais t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.ps_esgotamento_sanitario t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.ps_residuo_solido t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.publicacoes t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.qualidade t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.quant_residuos_recebidos t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.regulador_fiscalizador_ss t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.representante_servicos_ga t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.residuos_solidos_coleta t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.residuos_unidade_processamento t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.responsavel_simisab t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.saneamento_rural t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.tarifa t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.titular_servicos_ms t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.unidades t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.unidades_processamento_residuo_solido t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.unidades_residuos_solidos t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.unidades_residuos_solidos_rsc t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.unidades_residuos_solidos_rss t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

UPDATE tedplan.usuario t
SET id_municipio = NULL
WHERE t.id_municipio IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM tedplan.municipios m WHERE m.id_municipio = t.id_municipio
  );

-- 2) Add missing FKs (ON DELETE SET NULL; columns are nullable)

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='agua' AND constraint_name='fk_agua_municipio'
  ) THEN
    ALTER TABLE tedplan.agua
      ADD CONSTRAINT fk_agua_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='arquivo_politica_municipal' AND constraint_name='fk_arquivo_politica_municipal_municipio'
  ) THEN
    ALTER TABLE tedplan.arquivo_politica_municipal
      ADD CONSTRAINT fk_arquivo_politica_municipal_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='atualizacao_plano_municipal' AND constraint_name='fk_atualizacao_plano_municipal_municipio'
  ) THEN
    ALTER TABLE tedplan.atualizacao_plano_municipal
      ADD CONSTRAINT fk_atualizacao_plano_municipal_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='balanco' AND constraint_name='fk_balanco_municipio'
  ) THEN
    ALTER TABLE tedplan.balanco
      ADD CONSTRAINT fk_balanco_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='comunidades_tradicionais' AND constraint_name='fk_comunidades_tradicionais_municipio'
  ) THEN
    ALTER TABLE tedplan.comunidades_tradicionais
      ADD CONSTRAINT fk_comunidades_tradicionais_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='concessionarias' AND constraint_name='fk_concessionarias_municipio'
  ) THEN
    ALTER TABLE tedplan.concessionarias
      ADD CONSTRAINT fk_concessionarias_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='conselho_municipal_saneamento_basico' AND constraint_name='fk_conselho_municipal_saneamento_basico_municipio'
  ) THEN
    ALTER TABLE tedplan.conselho_municipal_saneamento_basico
      ADD CONSTRAINT fk_conselho_municipal_saneamento_basico_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='controle_social_sms' AND constraint_name='fk_controle_social_sms_municipio'
  ) THEN
    ALTER TABLE tedplan.controle_social_sms
      ADD CONSTRAINT fk_controle_social_sms_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='cooperativa_associacao_catadores' AND constraint_name='fk_cooperativa_associacao_catadores_municipio'
  ) THEN
    ALTER TABLE tedplan.cooperativa_associacao_catadores
      ADD CONSTRAINT fk_cooperativa_associacao_catadores_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='dados_complementares_unidade_rs' AND constraint_name='fk_dados_complementares_unidade_rs_municipio'
  ) THEN
    ALTER TABLE tedplan.dados_complementares_unidade_rs
      ADD CONSTRAINT fk_dados_complementares_unidade_rs_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='dados_demograficos' AND constraint_name='fk_dados_demograficos_municipio'
  ) THEN
    ALTER TABLE tedplan.dados_demograficos
      ADD CONSTRAINT fk_dados_demograficos_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='drenagem_aguas_pluviais' AND constraint_name='fk_drenagem_aguas_pluviais_municipio'
  ) THEN
    ALTER TABLE tedplan.drenagem_aguas_pluviais
      ADD CONSTRAINT fk_drenagem_aguas_pluviais_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='esgoto' AND constraint_name='fk_esgoto_municipio'
  ) THEN
    ALTER TABLE tedplan.esgoto
      ADD CONSTRAINT fk_esgoto_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='fn_agua_esgoto_sanitario' AND constraint_name='fk_fn_agua_esgoto_sanitario_municipio'
  ) THEN
    ALTER TABLE tedplan.fn_agua_esgoto_sanitario
      ADD CONSTRAINT fk_fn_agua_esgoto_sanitario_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='fn_drenagem_aguas_pluviais' AND constraint_name='fk_fn_drenagem_aguas_pluviais_municipio'
  ) THEN
    ALTER TABLE tedplan.fn_drenagem_aguas_pluviais
      ADD CONSTRAINT fk_fn_drenagem_aguas_pluviais_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='fn_residuos_solidos' AND constraint_name='fk_fn_residuos_solidos_municipio'
  ) THEN
    ALTER TABLE tedplan.fn_residuos_solidos
      ADD CONSTRAINT fk_fn_residuos_solidos_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='galeria' AND constraint_name='fk_galeria_municipio'
  ) THEN
    ALTER TABLE tedplan.galeria
      ADD CONSTRAINT fk_galeria_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='geral_agua_esgoto_sanitario' AND constraint_name='fk_geral_agua_esgoto_sanitario_municipio'
  ) THEN
    ALTER TABLE tedplan.geral_agua_esgoto_sanitario
      ADD CONSTRAINT fk_geral_agua_esgoto_sanitario_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='geral_da_ae_dh' AND constraint_name='fk_geral_da_ae_dh_municipio'
  ) THEN
    ALTER TABLE tedplan.geral_da_ae_dh
      ADD CONSTRAINT fk_geral_da_ae_dh_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='geral_dados_hidrograficos' AND constraint_name='fk_geral_dados_hidrograficos_municipio'
  ) THEN
    ALTER TABLE tedplan.geral_dados_hidrograficos
      ADD CONSTRAINT fk_geral_dados_hidrograficos_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='gestao_associada' AND constraint_name='fk_gestao_associada_municipio'
  ) THEN
    ALTER TABLE tedplan.gestao_associada
      ADD CONSTRAINT fk_gestao_associada_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='indicador_municipio' AND constraint_name='fk_indicador_municipio_municipio'
  ) THEN
    ALTER TABLE tedplan.indicador_municipio
      ADD CONSTRAINT fk_indicador_municipio_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='participacao_controle_social' AND constraint_name='fk_participacao_controle_social_municipio'
  ) THEN
    ALTER TABLE tedplan.participacao_controle_social
      ADD CONSTRAINT fk_participacao_controle_social_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='plano_municipal' AND constraint_name='fk_plano_municipal_municipio'
  ) THEN
    ALTER TABLE tedplan.plano_municipal
      ADD CONSTRAINT fk_plano_municipal_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='politica_municipal' AND constraint_name='fk_politica_municipal_municipio'
  ) THEN
    ALTER TABLE tedplan.politica_municipal
      ADD CONSTRAINT fk_politica_municipal_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='posts' AND constraint_name='fk_posts_municipio'
  ) THEN
    ALTER TABLE tedplan.posts
      ADD CONSTRAINT fk_posts_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='presidencia_conselho_municipal_saneamento_basico' AND constraint_name='fk_presidencia_conselho_municipal_saneamento_basico_municipio'
  ) THEN
    ALTER TABLE tedplan.presidencia_conselho_municipal_saneamento_basico
      ADD CONSTRAINT fk_presidencia_conselho_municipal_saneamento_basico_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='ps_abastecimento_agua' AND constraint_name='fk_ps_abastecimento_agua_municipio'
  ) THEN
    ALTER TABLE tedplan.ps_abastecimento_agua
      ADD CONSTRAINT fk_ps_abastecimento_agua_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='ps_drenagem_aguas_pluviais' AND constraint_name='fk_ps_drenagem_aguas_pluviais_municipio'
  ) THEN
    ALTER TABLE tedplan.ps_drenagem_aguas_pluviais
      ADD CONSTRAINT fk_ps_drenagem_aguas_pluviais_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='ps_esgotamento_sanitario' AND constraint_name='fk_ps_esgotamento_sanitario_municipio'
  ) THEN
    ALTER TABLE tedplan.ps_esgotamento_sanitario
      ADD CONSTRAINT fk_ps_esgotamento_sanitario_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='ps_residuo_solido' AND constraint_name='fk_ps_residuo_solido_municipio'
  ) THEN
    ALTER TABLE tedplan.ps_residuo_solido
      ADD CONSTRAINT fk_ps_residuo_solido_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='publicacoes' AND constraint_name='fk_publicacoes_municipio'
  ) THEN
    ALTER TABLE tedplan.publicacoes
      ADD CONSTRAINT fk_publicacoes_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='qualidade' AND constraint_name='fk_qualidade_municipio'
  ) THEN
    ALTER TABLE tedplan.qualidade
      ADD CONSTRAINT fk_qualidade_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='quant_residuos_recebidos' AND constraint_name='fk_quant_residuos_recebidos_municipio'
  ) THEN
    ALTER TABLE tedplan.quant_residuos_recebidos
      ADD CONSTRAINT fk_quant_residuos_recebidos_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='regulador_fiscalizador_ss' AND constraint_name='fk_regulador_fiscalizador_ss_municipio'
  ) THEN
    ALTER TABLE tedplan.regulador_fiscalizador_ss
      ADD CONSTRAINT fk_regulador_fiscalizador_ss_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='representante_servicos_ga' AND constraint_name='fk_representante_servicos_ga_municipio'
  ) THEN
    ALTER TABLE tedplan.representante_servicos_ga
      ADD CONSTRAINT fk_representante_servicos_ga_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='residuos_solidos_coleta' AND constraint_name='fk_residuos_solidos_coleta_municipio'
  ) THEN
    ALTER TABLE tedplan.residuos_solidos_coleta
      ADD CONSTRAINT fk_residuos_solidos_coleta_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='residuos_unidade_processamento' AND constraint_name='fk_residuos_unidade_processamento_municipio'
  ) THEN
    ALTER TABLE tedplan.residuos_unidade_processamento
      ADD CONSTRAINT fk_residuos_unidade_processamento_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='responsavel_simisab' AND constraint_name='fk_responsavel_simisab_municipio'
  ) THEN
    ALTER TABLE tedplan.responsavel_simisab
      ADD CONSTRAINT fk_responsavel_simisab_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='saneamento_rural' AND constraint_name='fk_saneamento_rural_municipio'
  ) THEN
    ALTER TABLE tedplan.saneamento_rural
      ADD CONSTRAINT fk_saneamento_rural_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='tarifa' AND constraint_name='fk_tarifa_municipio'
  ) THEN
    ALTER TABLE tedplan.tarifa
      ADD CONSTRAINT fk_tarifa_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='titular_servicos_ms' AND constraint_name='fk_titular_servicos_ms_municipio'
  ) THEN
    ALTER TABLE tedplan.titular_servicos_ms
      ADD CONSTRAINT fk_titular_servicos_ms_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='unidades' AND constraint_name='fk_unidades_municipio'
  ) THEN
    ALTER TABLE tedplan.unidades
      ADD CONSTRAINT fk_unidades_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='unidades_processamento_residuo_solido' AND constraint_name='fk_unidades_processamento_residuo_solido_municipio'
  ) THEN
    ALTER TABLE tedplan.unidades_processamento_residuo_solido
      ADD CONSTRAINT fk_unidades_processamento_residuo_solido_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='unidades_residuos_solidos' AND constraint_name='fk_unidades_residuos_solidos_municipio'
  ) THEN
    ALTER TABLE tedplan.unidades_residuos_solidos
      ADD CONSTRAINT fk_unidades_residuos_solidos_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='unidades_residuos_solidos_rsc' AND constraint_name='fk_unidades_residuos_solidos_rsc_municipio'
  ) THEN
    ALTER TABLE tedplan.unidades_residuos_solidos_rsc
      ADD CONSTRAINT fk_unidades_residuos_solidos_rsc_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='unidades_residuos_solidos_rss' AND constraint_name='fk_unidades_residuos_solidos_rss_municipio'
  ) THEN
    ALTER TABLE tedplan.unidades_residuos_solidos_rss
      ADD CONSTRAINT fk_unidades_residuos_solidos_rss_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='tedplan' AND table_name='usuario' AND constraint_name='fk_usuario_municipio'
  ) THEN
    ALTER TABLE tedplan.usuario
      ADD CONSTRAINT fk_usuario_municipio
      FOREIGN KEY (id_municipio) REFERENCES tedplan.municipios(id_municipio)
      ON UPDATE CASCADE ON DELETE SET NULL;
  END IF;
END $$;

-- 3) Drop unused empty tables (no code references)
DROP TABLE IF EXISTS tedplan.atualizacao_participacao_controle_social CASCADE;
DROP TABLE IF EXISTS tedplan.atualizacao_plano_municipal CASCADE;
DROP TABLE IF EXISTS tedplan.dados_complementares_unidade_rs CASCADE;
DROP TABLE IF EXISTS tedplan.equipe CASCADE;
DROP TABLE IF EXISTS tedplan.geral_agua_esgoto_sanitario CASCADE;
DROP TABLE IF EXISTS tedplan.geral_dados_hidrograficos CASCADE;
DROP TABLE IF EXISTS tedplan.membro_equipe CASCADE;

COMMIT;
